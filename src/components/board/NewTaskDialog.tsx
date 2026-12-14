"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { fromInputDate } from "@/lib/date";
import type { TaskInput } from "@/lib/validations";
import type { Priority, Status } from "@/generated/prisma/browser";
import { LabelSelect, PrioritySelect, StatusSelect } from "./TaskSelects";

type NewTaskDialogProps = {
  open: boolean;
  defaultStatus: Status;
  onOpenChange: (open: boolean) => void;
  onCreate: (input: TaskInput) => Promise<boolean>;
};

const NewTaskDialog = ({
  open,
  defaultStatus,
  onOpenChange,
  onCreate,
}: NewTaskDialogProps) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState<Status>(defaultStatus);
  const [priority, setPriority] = useState<Priority>("MEDIUM");
  const [label, setLabel] = useState<string | null>(null);
  const [dueDate, setDueDate] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Fresh form every time it opens
  const [lastOpen, setLastOpen] = useState(open);
  if (open !== lastOpen) {
    setLastOpen(open);
    if (open) {
      setTitle("");
      setDescription("");
      setStatus(defaultStatus);
      setPriority("MEDIUM");
      setLabel(null);
      setDueDate("");
      setError("");
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError("Give the task a title");
      return;
    }

    setLoading(true);
    const ok = await onCreate({
      title,
      description: description || null,
      status,
      priority,
      label,
      dueDate: fromInputDate(dueDate),
    });
    setLoading(false);
    if (ok) onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-lg font-bold">New task</DialogTitle>
          <DialogDescription>
            It lands at the bottom of the column you pick.
          </DialogDescription>
        </DialogHeader>

        {/* Form */}
        <form onSubmit={handleSubmit} className="grid gap-4" noValidate>
          <div className="grid gap-2">
            <Label htmlFor="new-title">Title</Label>
            <Input
              id="new-title"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                setError("");
              }}
              placeholder="What needs doing?"
              maxLength={120}
              aria-invalid={!!error}
              autoFocus
            />
            {error && (
              <p className="text-[12.5px] font-medium text-destructive">
                {error}
              </p>
            )}
          </div>

          <div className="grid gap-2">
            <Label htmlFor="new-description">Description</Label>
            <Textarea
              id="new-description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Add a few details (optional)"
              maxLength={2000}
              rows={3}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="grid gap-2">
              <Label htmlFor="new-status">Status</Label>
              <StatusSelect
                id="new-status"
                value={status}
                onChange={setStatus}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="new-priority">Priority</Label>
              <PrioritySelect
                id="new-priority"
                value={priority}
                onChange={setPriority}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="new-label">Label</Label>
              <LabelSelect id="new-label" value={label} onChange={setLabel} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="new-due">Due date</Label>
              <Input
                id="new-due"
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
              />
            </div>
          </div>

          <DialogFooter className="mx-0 mb-0 rounded-none border-0 bg-transparent p-0 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={loading}>
              {loading && <Loader2 className="animate-spin" />}
              Create task
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default NewTaskDialog;
