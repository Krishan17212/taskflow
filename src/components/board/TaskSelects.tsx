"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { columns, labels, priorities } from "@/lib/constants";
import type { Priority, Status } from "@/generated/prisma/browser";

type SelectProps<T> = {
  id?: string;
  value: T;
  onChange: (value: T) => void;
};

export const StatusSelect = ({ id, value, onChange }: SelectProps<Status>) => {
  return (
    <Select value={value} onValueChange={(v) => onChange(v as Status)}>
      <SelectTrigger id={id} className="w-full">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {columns.map((item) => (
          <SelectItem key={item.id} value={item.id}>
            <span
              className="size-2 rounded-full"
              style={{ background: item.color }}
            />
            {item.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
};

export const PrioritySelect = ({
  id,
  value,
  onChange,
}: SelectProps<Priority>) => {
  return (
    <Select value={value} onValueChange={(v) => onChange(v as Priority)}>
      <SelectTrigger id={id} className="w-full">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {priorities.map((item) => (
          <SelectItem key={item.id} value={item.id}>
            {item.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
};

// Radix select can't hold an empty value, so "none" stands for no label
export const LabelSelect = ({
  id,
  value,
  onChange,
}: SelectProps<string | null>) => {
  return (
    <Select
      value={value ?? "none"}
      onValueChange={(v) => onChange(v === "none" ? null : v)}
    >
      <SelectTrigger id={id} className="w-full">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="none">No label</SelectItem>
        {labels.map((item) => (
          <SelectItem key={item.name} value={item.name}>
            <span
              className="size-2 rounded-full"
              style={{ background: item.color }}
            />
            {item.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
};
