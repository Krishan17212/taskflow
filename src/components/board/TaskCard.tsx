"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { motion } from "motion/react";
import { Calendar, CheckSquare, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { labelColor } from "@/lib/constants";
import { formatDue, isOverdue, isToday } from "@/lib/date";
import type { TaskWithChecklist } from "@/lib/types";

const priorityStyle = {
  HIGH: "text-[#c0302d] bg-[#d4413e]/12 dark:text-[#f8a5a3] dark:bg-[#f08a87]/15",
  MEDIUM: "text-[#9a6206] bg-[#c27c0e]/12 dark:text-[#f5c46e] dark:bg-[#f5b84a]/15",
  LOW: "text-[#17804f] bg-[#1f9d63]/12 dark:text-[#6fe0b0] dark:bg-[#4fd39b]/15",
};

type CardProps = {
  task: TaskWithChecklist;
  onOpen?: (id: string) => void;
  overlay?: boolean;
};

export const CardBody = ({ task, overlay }: CardProps) => {
  const done = task.status === "COMPLETED";
  const doneItems = task.checklist.filter((item) => item.done).length;
  const total = task.checklist.length;

  return (
    <div
      className={cn(
        "task_card flex flex-col gap-2.5 rounded-2xl bg-background p-3.5 text-left neu-sm",
        overlay && "neu-lg rotate-2 cursor-grabbing",
      )}
    >
      {/* Tags */}
      <div className="flex flex-wrap items-center gap-1.5">
        <span
          className={cn(
            "rounded-full px-2 py-0.5 text-[11px] font-bold",
            priorityStyle[task.priority],
          )}
        >
          {task.priority.charAt(0) + task.priority.slice(1).toLowerCase()}
        </span>
        {task.label && (
          <span className="flex items-center gap-1 text-[11.5px] font-semibold text-muted-foreground">
            <span
              className="size-1.5 rounded-full"
              style={{ background: labelColor(task.label) }}
            />
            {task.label}
          </span>
        )}
        {done && (
          <span className="ml-auto grid size-5 place-items-center rounded-full bg-(--col-done) text-white dark:text-[#10241a]">
            <Check className="size-3" strokeWidth={3} />
          </span>
        )}
      </div>

      {/* Text */}
      <div>
        <h3
          className={cn(
            "text-[14px] leading-snug font-semibold",
            done && "text-muted-foreground line-through",
          )}
        >
          {task.title}
        </h3>
        {task.description && (
          <p className="mt-1 line-clamp-2 text-[12.5px] leading-relaxed text-muted-foreground">
            {task.description}
          </p>
        )}
      </div>

      {total > 0 && (
        <div className="h-1.5 overflow-hidden rounded-full neu-inset">
          <div
            className="h-full rounded-full bg-primary transition-[width] duration-500"
            style={{ width: `${(doneItems / total) * 100}%` }}
          />
        </div>
      )}

      {/* Meta */}
      {(task.dueDate || total > 0) && (
        <div className="flex items-center gap-3 text-[12px] font-medium text-muted-foreground">
          {task.dueDate && (
            <span
              className={cn(
                "flex items-center gap-1",
                !done &&
                  (isToday(task.dueDate) || isOverdue(task.dueDate)) &&
                  "font-bold text-[#dc2626] dark:text-[#fca5a5]",
              )}
            >
              <Calendar className="size-3.5" aria-hidden />
              {formatDue(task.dueDate)}
            </span>
          )}
          {total > 0 && (
            <span className="flex items-center gap-1">
              <CheckSquare className="size-3.5" aria-hidden />
              {doneItems}/{total}
            </span>
          )}
        </div>
      )}
    </div>
  );
};

const TaskCard = ({ task, onOpen }: CardProps) => {
  const {
    setNodeRef,
    attributes,
    listeners,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id, data: { status: task.status } });

  // Space picks the card up with the keyboard, Enter opens it
  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      onOpen?.(task.id);
      return;
    }
    listeners?.onKeyDown?.(e);
  };

  return (
    <div
      ref={setNodeRef}
      style={{ transform: CSS.Translate.toString(transform), transition }}
      {...attributes}
      {...listeners}
      onKeyDown={handleKeyDown}
      onClick={() => onOpen?.(task.id)}
      aria-label={`${task.title}, open details`}
      className={cn(
        "touch-manipulation rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-ring",
        isDragging && "opacity-40",
      )}
    >
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        whileHover={{ y: -2 }}
      >
        <CardBody task={task} />
      </motion.div>
    </div>
  );
};

export default TaskCard;
