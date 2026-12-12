"use client";

import { useState } from "react";
import { columns } from "@/lib/constants";
import type { TaskWithChecklist } from "@/lib/types";
import Column from "./Column";

type BoardProps = {
  initialTasks: TaskWithChecklist[];
};

const Board = ({ initialTasks }: BoardProps) => {
  const [tasks] = useState(initialTasks);

  return (
    <main className="board_main min-h-dvh px-4 py-6 sm:px-6">
      <h1 className="mb-4 text-xl font-bold">Your tasks</h1>

      {/* Columns */}
      <div className="flex snap-x gap-5 overflow-x-auto pb-4">
        {columns.map((column) => (
          <Column
            key={column.id}
            {...column}
            tasks={tasks.filter((task) => task.status === column.id)}
            onOpen={() => {}}
            onAdd={() => {}}
          />
        ))}
      </div>
    </main>
  );
};

export default Board;
