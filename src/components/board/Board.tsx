"use client";

import { useState } from "react";
import type { TaskWithChecklist } from "@/lib/types";

type BoardProps = {
  initialTasks: TaskWithChecklist[];
};

const Board = ({ initialTasks }: BoardProps) => {
  const [tasks] = useState(initialTasks);

  return (
    <main className="board_main min-h-dvh px-4 py-6 sm:px-6">
      <h1 className="mb-4 text-xl font-bold">Your tasks</h1>
      <ul className="flex flex-col gap-2">
        {tasks.map((task) => (
          <li key={task.id} className="rounded-2xl p-3 neu-sm">
            {task.title}
          </li>
        ))}
      </ul>
    </main>
  );
};

export default Board;
