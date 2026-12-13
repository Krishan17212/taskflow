"use client";

import { useRef, useState } from "react";
import { toast } from "sonner";
import {
  DndContext,
  DragOverlay,
  KeyboardSensor,
  PointerSensor,
  TouchSensor,
  closestCorners,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragOverEvent,
  type DragStartEvent,
} from "@dnd-kit/core";
import { sortableKeyboardCoordinates } from "@dnd-kit/sortable";
import { moveTask } from "@/lib/actions";
import { columns } from "@/lib/constants";
import type { TaskWithChecklist } from "@/lib/types";
import type { Status } from "@/generated/prisma/browser";
import Column from "./Column";
import { CardBody } from "./TaskCard";

type BoardProps = {
  initialTasks: TaskWithChecklist[];
};

const statusIds = columns.map((col) => col.id) as string[];

const Board = ({ initialTasks }: BoardProps) => {
  const [tasks, setTasks] = useState(initialTasks);
  const [activeId, setActiveId] = useState<string | null>(null);

  // Board before the drag started, to undo a failed or cancelled move
  const dragStart = useRef<TaskWithChecklist[]>([]);

  const sensors = useSensors(
    // A few px before a drag starts, so a click still opens the card
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(TouchSensor, {
      activationConstraint: { delay: 180, tolerance: 6 },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
      keyboardCodes: {
        start: ["Space"],
        cancel: ["Escape"],
        end: ["Space"],
      },
    }),
  );

  const activeTask = tasks.find((task) => task.id === activeId) ?? null;

  const statusOf = (id: string, list: TaskWithChecklist[]) => {
    if (statusIds.includes(id)) return id as Status;
    return list.find((task) => task.id === id)?.status;
  };

  // Drag and drop
  const handleDragStart = ({ active }: DragStartEvent) => {
    dragStart.current = tasks;
    setActiveId(String(active.id));
  };

  const handleDragOver = ({ active, over }: DragOverEvent) => {
    if (!over) return;
    const id = String(active.id);
    const overId = String(over.id);

    setTasks((prev) => {
      const from = statusOf(id, prev);
      const to = statusOf(overId, prev);
      if (!from || !to || from === to) return prev;

      // Moved into another column: change status and put it at the end
      const moved = { ...prev.find((task) => task.id === id)!, status: to };
      return [...prev.filter((task) => task.id !== id), moved];
    });
  };

  const handleDragEnd = async ({ active, over }: DragEndEvent) => {
    setActiveId(null);
    if (!over) {
      setTasks(dragStart.current);
      return;
    }

    const id = String(active.id);
    const before = dragStart.current.find((task) => task.id === id)!;
    const status = tasks.find((task) => task.id === id)!.status;
    if (before.status === status) return;

    // Last in the new column
    const last = tasks
      .filter((task) => task.status === status && task.id !== id)
      .reduce((max, task) => Math.max(max, task.position), 0);
    const position = last + 1000;

    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? {
              ...task,
              position,
              completedAt: status === "COMPLETED" ? new Date() : null,
            }
          : task,
      ),
    );

    const res = await moveTask(id, status, position);
    if (!res.success) {
      setTasks(dragStart.current);
      toast.error(res.message);
      return;
    }
    const name = columns.find((col) => col.id === status)?.name;
    toast.success(`Moved to ${name}`);
  };

  const handleDragCancel = () => {
    setActiveId(null);
    setTasks(dragStart.current);
  };

  return (
    <main className="board_main min-h-dvh px-4 py-6 sm:px-6">
      <h1 className="mb-4 text-xl font-bold">Your tasks</h1>

      {/* Columns */}
      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragOver={handleDragOver}
        onDragEnd={handleDragEnd}
        onDragCancel={handleDragCancel}
      >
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

        <DragOverlay dropAnimation={{ duration: 200 }}>
          {activeTask && <CardBody task={activeTask} overlay />}
        </DragOverlay>
      </DndContext>
    </main>
  );
};

export default Board;
