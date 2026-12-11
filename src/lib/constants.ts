import type { Priority, Status } from "@/generated/prisma/browser";

export const columns: { id: Status; name: string; color: string }[] = [
  { id: "TODO", name: "Yet to start", color: "var(--col-todo)" },
  { id: "IN_PROGRESS", name: "In progress", color: "var(--col-progress)" },
  { id: "PENDING", name: "Pending", color: "var(--col-pending)" },
  { id: "COMPLETED", name: "Completed", color: "var(--col-done)" },
];

export const priorities: { id: Priority; name: string }[] = [
  { id: "HIGH", name: "High" },
  { id: "MEDIUM", name: "Medium" },
  { id: "LOW", name: "Low" },
];

export const labels = [
  { name: "Frontend", color: "#0ea5e9" },
  { name: "Backend", color: "#6366f1" },
  { name: "Design", color: "#ec4899" },
  { name: "Bug", color: "#ef4444" },
  { name: "Docs", color: "#10b981" },
  { name: "DevOps", color: "#8b5cf6" },
  { name: "Personal", color: "#f59e0b" },
];

export const labelColor = (name?: string | null) =>
  labels.find((item) => item.name === name)?.color ?? "var(--muted-foreground)";
