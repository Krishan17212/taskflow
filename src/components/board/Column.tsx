"use client";

import { Plus } from "lucide-react";
import type { Status } from "@/generated/prisma/browser";
import type { TaskWithChecklist } from "@/lib/types";
import TaskCard from "./TaskCard";

type ColumnProps = {
  id: Status;
  name: string;
  color: string;
  tasks: TaskWithChecklist[];
  onOpen: (id: string) => void;
  onAdd: (status: Status) => void;
};

const Column = ({ id, name, color, tasks, onOpen, onAdd }: ColumnProps) => {
  return (
    <section
      aria-label={name}
      className="board_column flex w-[86vw] max-w-[360px] shrink-0 snap-start flex-col sm:w-[340px] lg:max-w-none lg:min-w-[300px] lg:flex-1"
    >
      {/* Header */}
      <div className="mb-3 flex items-center gap-2 px-1.5">
        <span className="size-2.5 rounded-full" style={{ background: color }} />
        <h2 className="text-[13.5px] font-bold">{name}</h2>
        <span className="rounded-full px-2 py-0.5 text-[11.5px] font-bold text-muted-foreground neu-inset">
          {tasks.length}
        </span>
        <button
          onClick={() => onAdd(id)}
          aria-label={`Add task to ${name}`}
          className="ml-auto grid size-7 place-items-center rounded-lg text-muted-foreground transition hover:text-primary hover:neu-sm"
        >
          <Plus className="size-4" />
        </button>
      </div>

      {/* Cards */}
      <div className="flex min-h-40 flex-1 flex-col gap-3 rounded-[22px] p-3 neu-inset">
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} onOpen={onOpen} />
        ))}

        {tasks.length === 0 && (
          <p className="grid flex-1 place-items-center py-6 text-center text-[12.5px] text-muted-foreground">
            No tasks yet
          </p>
        )}
      </div>
    </section>
  );
};

export default Column;
