"use server";

import { auth } from "@clerk/nextjs/server";
import { prisma } from "./prisma";
import type { ActionResult, TaskWithChecklist } from "./types";
import {
  moveSchema,
  taskSchema,
  updateTaskSchema,
  type TaskInput,
} from "./validations";

const getUserId = async () => {
  const { userId } = await auth();
  if (!userId) throw new Error("You need to be signed in");
  return userId;
};

// Only lets a user touch their own task
const findOwnTask = async (id: string, userId: string) => {
  const task = await prisma.task.findFirst({ where: { id, userId } });
  if (!task) throw new Error("Task not found");
  return task;
};

// Create task
const createTask = async (
  input: TaskInput,
): Promise<ActionResult<TaskWithChecklist>> => {
  try {
    const userId = await getUserId();
    const parsed = taskSchema.safeParse(input);
    if (!parsed.success) {
      return { success: false, message: parsed.error.issues[0].message };
    }

    // New tasks go to the bottom of their column
    const last = await prisma.task.findFirst({
      where: { userId, status: parsed.data.status },
      orderBy: { position: "desc" },
    });

    const task = await prisma.task.create({
      data: {
        ...parsed.data,
        userId,
        position: (last?.position ?? 0) + 1000,
        completedAt: parsed.data.status === "COMPLETED" ? new Date() : null,
      },
      include: { checklist: true },
    });

    return { success: true, data: task };
  } catch (error: any) {
    return { success: false, message: error?.message || "Couldn't create task" };
  }
};

// Update task (title, status, priority, due date...)
const updateTask = async (
  id: string,
  input: Partial<TaskInput>,
): Promise<ActionResult<TaskWithChecklist>> => {
  try {
    const userId = await getUserId();
    const old = await findOwnTask(id, userId);
    const parsed = updateTaskSchema.safeParse(input);
    if (!parsed.success) {
      return { success: false, message: parsed.error.issues[0].message };
    }

    const data = parsed.data;
    let completedAt = old.completedAt;
    let position = old.position;

    // Status changed from the details panel, card goes to the end of that column
    if (data.status && data.status !== old.status) {
      completedAt = data.status === "COMPLETED" ? new Date() : null;
      const last = await prisma.task.findFirst({
        where: { userId, status: data.status },
        orderBy: { position: "desc" },
      });
      position = (last?.position ?? 0) + 1000;
    }

    const task = await prisma.task.update({
      where: { id },
      data: { ...data, completedAt, position },
      include: { checklist: { orderBy: { position: "asc" } } },
    });

    return { success: true, data: task };
  } catch (error: any) {
    return { success: false, message: error?.message || "Couldn't update task" };
  }
};

// Drag and drop
const moveTask = async (
  id: string,
  status: string,
  position: number,
): Promise<ActionResult> => {
  try {
    const userId = await getUserId();
    const parsed = moveSchema.safeParse({ id, status, position });
    if (!parsed.success) {
      return { success: false, message: "Invalid move" };
    }

    const old = await findOwnTask(id, userId);
    const statusChanged = old.status !== parsed.data.status;

    await prisma.task.update({
      where: { id },
      data: {
        status: parsed.data.status,
        position: parsed.data.position,
        ...(statusChanged && {
          completedAt: parsed.data.status === "COMPLETED" ? new Date() : null,
        }),
      },
    });

    return { success: true, data: undefined };
  } catch (error: any) {
    return { success: false, message: error?.message || "Couldn't move task" };
  }
};

// Delete task
const deleteTask = async (id: string): Promise<ActionResult> => {
  try {
    const userId = await getUserId();
    await findOwnTask(id, userId);
    await prisma.task.delete({ where: { id } });
    return { success: true, data: undefined };
  } catch (error: any) {
    return { success: false, message: error?.message || "Couldn't delete task" };
  }
};

export { createTask, updateTask, moveTask, deleteTask };
