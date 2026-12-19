"use client";

import { useEffect, useRef } from "react";
import { Menu, Plus, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { priorities } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import type { Priority } from "@/generated/prisma/browser";
import ThemeToggle from "./ThemeToggle";
import UserMenu from "./UserMenu";

type TopbarProps = {
  search: string;
  priority: Priority | null;
  onSearch: (value: string) => void;
  onPriority: (value: Priority | null) => void;
  onNew: () => void;
  onMenu: () => void;
};

const Topbar = ({
  search,
  priority,
  onSearch,
  onPriority,
  onNew,
  onMenu,
}: TopbarProps) => {
  const inputRef = useRef<HTMLInputElement>(null);

  // "/" jumps to search, like github
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      const typing =
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.isContentEditable;
      if (e.key === "/" && !typing) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  return (
    <header className="topbar_inner flex flex-wrap items-center gap-3">
      {/* Menu button on mobile */}
      <Button
        variant="outline"
        size="icon"
        onClick={onMenu}
        aria-label="Open menu"
        className="lg:hidden"
      >
        <Menu />
      </Button>

      {/* Search */}
      <label className="relative min-w-0 flex-1 sm:max-w-sm">
        <span className="sr-only">Search tasks</span>
        <Search
          className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
          aria-hidden
        />
        <input
          ref={inputRef}
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              onSearch("");
              e.currentTarget.blur();
            }
          }}
          placeholder="Search tasks"
          aria-keyshortcuts="/"
          size={1}
          className="h-10 w-full rounded-xl bg-background pr-10 pl-10 text-[14px] outline-none neu-inset placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
        />
        <kbd className="absolute top-1/2 right-3 hidden -translate-y-1/2 rounded-md px-1.5 text-[11px] font-bold text-muted-foreground neu-sm sm:block">
          /
        </kbd>
      </label>

      {/* Priority filter */}
      <div
        role="group"
        aria-label="Filter by priority"
        className="flex items-center gap-2"
      >
        {priorities.map((item) => (
          <button
            key={item.id}
            onClick={() => onPriority(priority === item.id ? null : item.id)}
            aria-pressed={priority === item.id}
            className={cn(
              "rounded-full px-3.5 py-1.5 text-[13px] font-semibold text-muted-foreground transition neu-sm hover:text-foreground",
              priority === item.id &&
                "text-primary neu-inset hover:text-primary",
            )}
          >
            {item.name}
          </button>
        ))}
      </div>

      <div className="ml-auto flex items-center gap-2.5">
        <Button onClick={onNew} className="hidden sm:inline-flex">
          <Plus /> New task
        </Button>
        <Button
          onClick={onNew}
          size="icon"
          aria-label="New task"
          className="sm:hidden"
        >
          <Plus />
        </Button>
        <ThemeToggle />
        <UserMenu />
      </div>
    </header>
  );
};

export default Topbar;
