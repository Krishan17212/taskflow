"use client";

import { useState } from "react";
import { CheckCircle2, Trash2 } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { fromInputDate, toInputDate } from "@/lib/date";
import type { TaskWithChecklist } from "@/lib/types";
import type { TaskInput } from "@/lib/validations";
import { LabelSelect, PrioritySelect, StatusSelect } from "./TaskSelects";

type TaskSheetProps = {
  task: TaskWithChecklist | null;
  onClose: () => void;
  onUpdate: (id: string, input: Partial<TaskInput>) => void;
  onDelete: (id: string) => void;
};

type DetailsProps = Omit<TaskSheetProps, "task" | "onClose"> & {
  task: TaskWithChecklist;
};

const Details = ({ task, onUpdate, onDelete }: DetailsProps) => {
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description ?? "");

  const done = task.status === "COMPLETED";

  const saveTitle = () => {
    const value = title.trim();
    if (!value) {
      setTitle(task.title);
      return;
    }
    if (value !== task.title) onUpdate(task.id, { title: value });
  };

  const saveDescription = () => {
    if (description !== (task.description ?? "")) {
      onUpdate(task.id, { description: description || null });
    }
  };

  return (
    <>
      <SheetHeader className="px-6 pt-6 pb-0">
        <SheetTitle className="sr-only">Task details</SheetTitle>
        <SheetDescription className="sr-only">
          Edit the task. Changes save as you go.
        </SheetDescription>
        <Label htmlFor="sheet-title" className="sr-only">
          Title
        </Label>
        <Input
          id="sheet-title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onBlur={saveTitle}
          onKeyDown={(e) => e.key === "Enter" && e.currentTarget.blur()}
          maxLength={120}
          className="h-auto bg-transparent px-0 py-1 text-xl font-bold shadow-none focus-visible:ring-0 md:text-xl"
        />
      </SheetHeader>

      <div className="sheet_body flex-1 overflow-y-auto px-6 pb-6">
        {/* Fields */}
        <div className="grid grid-cols-2 gap-x-3 gap-y-4">
          <div className="grid gap-2">
            <Label htmlFor="sheet-status">Status</Label>
            <StatusSelect
              id="sheet-status"
              value={task.status}
              onChange={(status) => onUpdate(task.id, { status })}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="sheet-priority">Priority</Label>
            <PrioritySelect
              id="sheet-priority"
              value={task.priority}
              onChange={(priority) => onUpdate(task.id, { priority })}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="sheet-due">Due date</Label>
            <Input
              id="sheet-due"
              type="date"
              value={toInputDate(task.dueDate)}
              onChange={(e) =>
                onUpdate(task.id, { dueDate: fromInputDate(e.target.value) })
              }
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="sheet-label">Label</Label>
            <LabelSelect
              id="sheet-label"
              value={task.label}
              onChange={(label) => onUpdate(task.id, { label })}
            />
          </div>
        </div>

        <div className="mt-5 grid gap-2">
          <Label htmlFor="sheet-description">Description</Label>
          <Textarea
            id="sheet-description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            onBlur={saveDescription}
            placeholder="Add more details"
            maxLength={2000}
            rows={4}
          />
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-3 px-6 pb-6">
        <Button
          variant="outline"
          onClick={() => onDelete(task.id)}
          className="hover:text-destructive"
        >
          <Trash2 /> Delete
        </Button>
        <Button
          className="flex-1"
          onClick={() =>
            onUpdate(task.id, { status: done ? "TODO" : "COMPLETED" })
          }
        >
          <CheckCircle2 /> {done ? "Reopen task" : "Mark complete"}
        </Button>
      </div>
    </>
  );
};

const TaskSheet = ({ task, onClose, ...props }: TaskSheetProps) => {
  return (
    <Sheet open={!!task} onOpenChange={(open) => !open && onClose()}>
      <SheetContent
        className="w-full gap-5 sm:max-w-md"
        onOpenAutoFocus={(e) => e.preventDefault()}
      >
        {/* Keyed so the inputs reset when a different task opens */}
        {task && <Details key={task.id} task={task} {...props} />}
      </SheetContent>
    </Sheet>
  );
};

export default TaskSheet;
