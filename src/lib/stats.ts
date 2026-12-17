import { isToday, startOfWeek } from "./date";
import type { TaskWithChecklist } from "./types";

// Numbers for the stats row
export const getStats = (tasks: TaskWithChecklist[]) => {
  const total = tasks.length;
  const completed = tasks.filter((task) => task.status === "COMPLETED");
  const dueToday = tasks.filter(
    (task) => task.status !== "COMPLETED" && isToday(task.dueDate),
  ).length;
  const weekStart = startOfWeek();
  const thisWeek = completed.filter(
    (task) => task.completedAt && new Date(task.completedAt) >= weekStart,
  ).length;
  const percent = total ? Math.round((completed.length / total) * 100) : 0;

  return { total, completed: completed.length, dueToday, thisWeek, percent };
};
