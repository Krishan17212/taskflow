import { describe, expect, it } from "vitest";
import {
  checklistSchema,
  moveSchema,
  taskSchema,
  updateTaskSchema,
} from "./validations";

describe("taskSchema", () => {
  it("fills in status and priority", () => {
    const res = taskSchema.parse({ title: "Buy milk" });
    expect(res.status).toBe("TODO");
    expect(res.priority).toBe("MEDIUM");
  });

  it("trims the title", () => {
    expect(taskSchema.parse({ title: "  Buy milk  " }).title).toBe("Buy milk");
  });

  it("rejects an empty title", () => {
    const res = taskSchema.safeParse({ title: "   " });
    expect(res.success).toBe(false);
  });

  it("rejects a title over 120 characters", () => {
    const res = taskSchema.safeParse({ title: "a".repeat(121) });
    expect(res.success).toBe(false);
  });

  it("rejects an unknown status", () => {
    const res = taskSchema.safeParse({ title: "Task", status: "DONE" });
    expect(res.success).toBe(false);
  });

  it("turns a date string into a Date", () => {
    const res = taskSchema.parse({ title: "Task", dueDate: "2026-12-25" });
    expect(res.dueDate).toBeInstanceOf(Date);
  });
});

describe("taskSchema optional fields", () => {
  it("rejects a description over 2000 characters", () => {
    const result = taskSchema.safeParse({
      title: "Task",
      description: "a".repeat(2001),
    });
    expect(result.success).toBe(false);
  });

  it("rejects a label over 30 characters", () => {
    const result = taskSchema.safeParse({
      title: "Task",
      label: "a".repeat(31),
    });
    expect(result.success).toBe(false);
  });

  it("accepts null for the optional fields", () => {
    const result = taskSchema.safeParse({
      title: "Task",
      description: null,
      label: null,
      dueDate: null,
    });
    expect(result.success).toBe(true);
  });
});

describe("updateTaskSchema", () => {
  it("accepts a single field", () => {
    expect(updateTaskSchema.safeParse({ priority: "HIGH" }).success).toBe(true);
  });

  it("still checks the fields it gets", () => {
    expect(updateTaskSchema.safeParse({ title: "" }).success).toBe(false);
  });
});

describe("moveSchema", () => {
  it("needs a finite position", () => {
    const base = { id: "t1", status: "PENDING" };
    expect(moveSchema.safeParse({ ...base, position: 2.5 }).success).toBe(true);
    expect(moveSchema.safeParse({ ...base, position: Infinity }).success).toBe(
      false,
    );
  });

  it("rejects an empty id and an unknown status", () => {
    expect(
      moveSchema.safeParse({ id: "", status: "TODO", position: 1 }).success,
    ).toBe(false);
    expect(
      moveSchema.safeParse({ id: "t1", status: "DONE", position: 1 }).success,
    ).toBe(false);
  });
});

describe("checklistSchema", () => {
  it("rejects empty text", () => {
    const res = checklistSchema.safeParse({ taskId: "t1", text: " " });
    expect(res.success).toBe(false);
  });

  it("accepts a normal item", () => {
    const res = checklistSchema.safeParse({ taskId: "t1", text: "Call mom" });
    expect(res.success).toBe(true);
  });

  it("trims the text", () => {
    const res = checklistSchema.parse({ taskId: "t1", text: "  Call mom  " });
    expect(res.text).toBe("Call mom");
  });

  it("rejects text over 200 characters", () => {
    const res = checklistSchema.safeParse({
      taskId: "t1",
      text: "a".repeat(201),
    });
    expect(res.success).toBe(false);
  });
});
