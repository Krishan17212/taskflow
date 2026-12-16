"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useUser } from "@clerk/nextjs";
import { motion } from "motion/react";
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
import { arrayMove, sortableKeyboardCoordinates } from "@dnd-kit/sortable";
import {
  addChecklistItem,
  createTask,
  deleteChecklistItem,
  deleteTask,
  moveTask,
  toggleChecklistItem,
  updateTask,
} from "@/lib/actions";
import { columns } from "@/lib/constants";
import { isOverdue, isToday } from "@/lib/date";
import type { TaskWithChecklist } from "@/lib/types";
import type { TaskInput } from "@/lib/validations";
import type { Priority, Status } from "@/generated/prisma/browser";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import Sidebar, { type View } from "@/components/layout/Sidebar";
import Topbar from "@/components/layout/Topbar";
import Column from "./Column";
import EmptyBoard from "./EmptyBoard";
import NewTaskDialog from "./NewTaskDialog";
import Stats from "./Stats";
import { CardBody } from "./TaskCard";
import TaskSheet from "./TaskSheet";

type BoardProps = {
  initialTasks: TaskWithChecklist[];
};

const statusIds = columns.map((col) => col.id) as string[];

const greeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
};

const Board = ({ initialTasks }: BoardProps) => {
  const { user } = useUser();
  const [tasks, setTasks] = useState(initialTasks);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [openId, setOpenId] = useState<string | null>(null);
  const [newOpen, setNewOpen] = useState(false);
  const [newStatus, setNewStatus] = useState<Status>("TODO");
  const [menuOpen, setMenuOpen] = useState(false);
  const [view, setView] = useState<View>("board");
  const [label, setLabel] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [priority, setPriority] = useState<Priority | null>(null);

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

  const visible = useMemo(() => {
    const query = search.trim().toLowerCase();
    return tasks.filter((task) => {
      if (priority && task.priority !== priority) return false;
      if (label && task.label !== label) return false;
      if (view === "today") return isToday(task.dueDate);
      if (view === "overdue") {
        return task.status !== "COMPLETED" && isOverdue(task.dueDate);
      }
      if (view === "high") return task.priority === "HIGH";
      if (view === "completed") return task.status === "COMPLETED";
      if (!query) return true;
      return (
        task.title.toLowerCase().includes(query) ||
        task.description?.toLowerCase().includes(query)
      );
    });
  }, [tasks, search, priority, label, view]);

  const counts = {
    board: tasks.length,
    today: tasks.filter((task) => isToday(task.dueDate)).length,
    overdue: tasks.filter(
      (task) => task.status !== "COMPLETED" && isOverdue(task.dueDate),
    ).length,
    high: tasks.filter((task) => task.priority === "HIGH").length,
    completed: tasks.filter((task) => task.status === "COMPLETED").length,
  };

  const labelCounts: Record<string, number> = {};
  tasks.forEach((task) => {
    if (task.label)
      labelCounts[task.label] = (labelCounts[task.label] ?? 0) + 1;
  });

  // Task actions
  const handleCreate = async (input: TaskInput) => {
    const res = await createTask(input);
    if (!res.success) {
      toast.error(res.message);
      return false;
    }
    setTasks((prev) => [...prev, res.data]);
    toast.success("Task created");
    return true;
  };

  const handleUpdate = async (id: string, input: Partial<TaskInput>) => {
    const old = tasks;
    const task = tasks.find((item) => item.id === id);
    if (!task) return;

    const statusChanged = !!input.status && input.status !== task.status;
    const updated = { ...task, ...input } as TaskWithChecklist;

    // New status: move the card to the end of that column right away
    if (statusChanged) {
      updated.completedAt = input.status === "COMPLETED" ? new Date() : null;
      setTasks((prev) => [...prev.filter((item) => item.id !== id), updated]);
    } else {
      setTasks((prev) => prev.map((item) => (item.id === id ? updated : item)));
    }

    const res = await updateTask(id, input);
    if (!res.success) {
      setTasks(old);
      toast.error(res.message);
      return;
    }

    setTasks((prev) => prev.map((item) => (item.id === id ? res.data : item)));
    if (statusChanged) {
      const name = columns.find((col) => col.id === input.status)?.name;
      toast.success(`Moved to ${name}`);
    }
  };

  const handleDelete = (id: string) => {
    const task = tasks.find((item) => item.id === id);
    if (!task) return;
    setOpenId(null);
    setTasks((prev) => prev.filter((item) => item.id !== id));

    // The real delete waits until the undo toast is gone
    let undone = false;
    let sent = false;
    const sendDelete = async () => {
      if (undone || sent) return;
      sent = true;
      const res = await deleteTask(id);
      if (!res.success) {
        setTasks((prev) => [...prev, task]);
        toast.error(res.message);
      }
    };

    toast("Task deleted", {
      duration: 5000,
      action: {
        label: "Undo",
        onClick: () => {
          undone = true;
          setTasks((prev) => [...prev, task]);
        },
      },
      onDismiss: sendDelete,
      onAutoClose: sendDelete,
    });
  };

  // Checklist
  const updateChecklist = (
    taskId: string,
    change: (
      list: TaskWithChecklist["checklist"],
    ) => TaskWithChecklist["checklist"],
  ) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId
          ? { ...task, checklist: change(task.checklist) }
          : task,
      ),
    );
  };

  const handleAddItem = async (taskId: string, text: string) => {
    const res = await addChecklistItem(taskId, text);
    if (!res.success) {
      toast.error(res.message);
      return;
    }
    updateChecklist(taskId, (list) => [...list, res.data]);
  };

  const handleToggleItem = async (
    taskId: string,
    itemId: string,
    done: boolean,
  ) => {
    updateChecklist(taskId, (list) =>
      list.map((item) => (item.id === itemId ? { ...item, done } : item)),
    );
    const res = await toggleChecklistItem(itemId, done);
    if (!res.success) {
      updateChecklist(taskId, (list) =>
        list.map((item) =>
          item.id === itemId ? { ...item, done: !done } : item,
        ),
      );
      toast.error(res.message);
    }
  };

  const handleDeleteItem = async (taskId: string, itemId: string) => {
    const old = tasks;
    updateChecklist(taskId, (list) =>
      list.filter((item) => item.id !== itemId),
    );
    const res = await deleteChecklistItem(itemId);
    if (!res.success) {
      setTasks(old);
      toast.error(res.message);
    }
  };

  const openNew = (status: Status = "TODO") => {
    setNewStatus(status);
    setNewOpen(true);
  };

  // "n" opens the new task dialog
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      const typing =
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.isContentEditable;
      if (e.key !== "n" || typing || e.metaKey || e.ctrlKey || e.altKey) return;
      if (document.querySelector('[role="dialog"]')) return;
      e.preventDefault();
      setNewStatus("TODO");
      setNewOpen(true);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  const handleView = (value: View) => {
    setView(value);
    setMenuOpen(false);
  };

  const handleLabel = (value: string | null) => {
    setLabel(value);
    setMenuOpen(false);
  };

  const openTask = tasks.find((task) => task.id === openId) ?? null;
  const activeTask = tasks.find((task) => task.id === activeId) ?? null;

  const statusOf = (id: string, list: TaskWithChecklist[]) => {
    if (statusIds.includes(id)) return id as Status;
    return list.find((task) => task.id === id)?.status;
  };

  // Halfway between the cards above and below it
  const positionFor = (id: string, list: TaskWithChecklist[]) => {
    const task = list.find((item) => item.id === id)!;
    const column = list.filter((item) => item.status === task.status);
    const index = column.findIndex((item) => item.id === id);
    const before = column[index - 1]?.position;
    const after = column[index + 1]?.position;
    if (before === undefined && after === undefined) return 1000;
    if (before === undefined) return after! - 1000;
    if (after === undefined) return before + 1000;
    return (before + after) / 2;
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

      // Moved into another column: change status and slot it in place
      const oldIndex = prev.findIndex((task) => task.id === id);
      const moved = { ...prev[oldIndex], status: to };
      const rest = prev.filter((task) => task.id !== id);
      let newIndex = rest.findIndex((task) => task.id === overId);
      if (newIndex === -1) {
        const lastInColumn = rest.findLastIndex((task) => task.status === to);
        newIndex = lastInColumn === -1 ? rest.length : lastInColumn + 1;
      }
      rest.splice(newIndex, 0, moved);
      return rest;
    });
  };

  const handleDragEnd = async ({ active, over }: DragEndEvent) => {
    setActiveId(null);
    if (!over) {
      setTasks(dragStart.current);
      return;
    }

    const id = String(active.id);
    const overId = String(over.id);

    // Reorder inside the same column
    let list = tasks;
    const oldIndex = list.findIndex((task) => task.id === id);
    const overIndex = list.findIndex((task) => task.id === overId);
    if (overIndex !== -1 && oldIndex !== overIndex) {
      list = arrayMove(list, oldIndex, overIndex);
    }

    const before = dragStart.current.find((task) => task.id === id)!;
    const status = list.find((task) => task.id === id)!.status;
    const sameSpot =
      before.status === status &&
      dragStart.current.findIndex((task) => task.id === id) ===
        list.findIndex((task) => task.id === id);
    if (sameSpot) {
      setTasks(list);
      return;
    }

    const position = positionFor(id, list);
    const statusChanged = before.status !== status;
    list = list.map((task) =>
      task.id === id
        ? {
            ...task,
            position,
            completedAt: statusChanged
              ? status === "COMPLETED"
                ? new Date()
                : null
              : task.completedAt,
          }
        : task,
    );
    setTasks(list);

    const res = await moveTask(id, status, position);
    if (!res.success) {
      setTasks(dragStart.current);
      toast.error(res.message);
      return;
    }
    if (statusChanged) {
      const name = columns.find((col) => col.id === status)?.name;
      toast.success(`Moved to ${name}`);
    }
  };

  const handleDragCancel = () => {
    setActiveId(null);
    setTasks(dragStart.current);
  };

  return (
    <div className="board_main flex min-h-dvh">
      {/* Sidebar */}
      <aside className="sticky top-0 hidden h-dvh w-20 shrink-0 lg:block 2xl:w-64">
        <Sidebar
          rail
          view={view}
          label={label}
          counts={counts}
          labelCounts={labelCounts}
          onView={handleView}
          onLabel={handleLabel}
        />
      </aside>

      {/* Sidebar on mobile */}
      <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
        <SheetContent side="left" className="w-72 p-0">
          <SheetTitle className="sr-only">Menu</SheetTitle>
          <Sidebar
            view={view}
            label={label}
            counts={counts}
            labelCounts={labelCounts}
            onView={handleView}
            onLabel={handleLabel}
          />
        </SheetContent>
      </Sheet>

      <main className="board_content min-w-0 flex-1 px-4 py-6 sm:px-6">
        <Topbar
          search={search}
          priority={priority}
          onSearch={setSearch}
          onPriority={setPriority}
          onNew={() => openNew()}
          onMenu={() => setMenuOpen(true)}
        />

        {/* Greeting */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="my-4"
        >
          <h1 className="text-2xl font-extrabold tracking-tight sm:text-[28px]">
            {greeting()}
            {user?.firstName ? `, ${user.firstName}` : ""}
          </h1>
          <p
            aria-live="polite"
            className="mt-1 text-[14px] text-muted-foreground"
          >
            {counts.today > 0
              ? `You have ${counts.today} ${counts.today === 1 ? "task" : "tasks"} due today.`
              : "Nothing due today. Nice."}
          </p>
        </motion.div>

        {tasks.length === 0 ? (
          <EmptyBoard onNew={() => openNew()} />
        ) : (
          <div className="flex flex-col gap-6">
            <Stats tasks={tasks} />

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
                    tasks={visible.filter((task) => task.status === column.id)}
                    onOpen={setOpenId}
                    onAdd={openNew}
                  />
                ))}
              </div>

              <DragOverlay dropAnimation={{ duration: 200 }}>
                {activeTask && <CardBody task={activeTask} overlay />}
              </DragOverlay>
            </DndContext>
          </div>
        )}
      </main>

      <TaskSheet
        task={openTask}
        onClose={() => setOpenId(null)}
        onUpdate={handleUpdate}
        onDelete={handleDelete}
        onAddItem={handleAddItem}
        onToggleItem={handleToggleItem}
        onDeleteItem={handleDeleteItem}
      />

      <NewTaskDialog
        open={newOpen}
        defaultStatus={newStatus}
        onOpenChange={setNewOpen}
        onCreate={handleCreate}
      />
    </div>
  );
};

export default Board;
