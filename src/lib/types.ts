import type { ChecklistItem, Task } from "@/generated/prisma/browser";

export type TaskWithChecklist = Task & { checklist: ChecklistItem[] };

export type ActionResult<T = undefined> =
  | { success: true; data: T }
  | { success: false; message: string };
