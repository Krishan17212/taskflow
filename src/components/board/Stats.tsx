"use client";

import { motion } from "motion/react";
import { isToday, startOfWeek } from "@/lib/date";
import type { TaskWithChecklist } from "@/lib/types";

const Stats = ({ tasks }: { tasks: TaskWithChecklist[] }) => {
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

  const radius = 26;
  const circle = 2 * Math.PI * radius;

  const items = [
    { name: "Total tasks", value: total },
    { name: "Due today", value: dueToday },
    { name: "Done this week", value: thisWeek },
  ];

  return (
    <div className="stats_row grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
      {/* Progress */}
      <div className="col-span-2 flex items-center gap-4 rounded-[22px] p-4 neu lg:col-span-1">
        <div className="relative size-16 shrink-0">
          <svg viewBox="0 0 64 64" className="size-16 -rotate-90">
            <circle
              cx="32"
              cy="32"
              r={radius}
              fill="none"
              strokeWidth="7"
              className="stroke-border"
            />
            <motion.circle
              cx="32"
              cy="32"
              r={radius}
              fill="none"
              strokeWidth="7"
              strokeLinecap="round"
              className="stroke-primary"
              strokeDasharray={circle}
              initial={{ strokeDashoffset: circle }}
              animate={{ strokeDashoffset: circle - (circle * percent) / 100 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            />
          </svg>
          <span className="absolute inset-0 grid place-items-center text-[13px] font-extrabold tabular-nums">
            {percent}%
          </span>
        </div>
        <div>
          <p className="text-[15px] font-bold">Overall progress</p>
          <p className="text-[12.5px] text-muted-foreground">
            {completed.length} of {total} completed
          </p>
        </div>
      </div>

      {items.map((item) => (
        <div
          key={item.name}
          className="flex flex-col justify-center rounded-[22px] px-4 py-3.5 neu last:col-span-2 sm:last:col-span-1"
        >
          <motion.span
            key={item.value}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-2xl font-extrabold tracking-tight tabular-nums"
          >
            {item.value}
          </motion.span>
          <span className="text-[12.5px] font-medium text-muted-foreground">
            {item.name}
          </span>
        </div>
      ))}
    </div>
  );
};

export default Stats;
