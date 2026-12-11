import { z } from "zod";

const status = z.enum(["TODO", "IN_PROGRESS", "PENDING", "COMPLETED"]);
const priority = z.enum(["LOW", "MEDIUM", "HIGH"]);

export const taskSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "Title is required")
    .max(120, "Keep the title under 120 characters"),
  description: z.string().trim().max(2000).optional().nullable(),
  status: status.default("TODO"),
  priority: priority.default("MEDIUM"),
  label: z.string().trim().max(30).optional().nullable(),
  dueDate: z.coerce.date().optional().nullable(),
});

export const updateTaskSchema = taskSchema.partial();

export const moveSchema = z.object({
  id: z.string().min(1),
  status,
  position: z.number().finite(),
});

export const checklistSchema = z.object({
  taskId: z.string().min(1),
  text: z.string().trim().min(1, "Item can't be empty").max(200),
});

export type TaskInput = z.input<typeof taskSchema>;
