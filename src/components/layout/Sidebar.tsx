"use client";

import { UserButton, useUser } from "@clerk/nextjs";
import { CalendarClock, CheckCircle2, Flame, LayoutGrid } from "lucide-react";
import { cn } from "@/lib/utils";
import Logo from "./Logo";

export type View = "board" | "today" | "high" | "completed";

type SidebarProps = {
  view: View;
  counts: Record<View, number>;
  onView: (view: View) => void;
  rail?: boolean;
};

const navLinks: { id: View; name: string; icon: typeof LayoutGrid }[] = [
  { id: "board", name: "Board", icon: LayoutGrid },
  { id: "today", name: "Due today", icon: CalendarClock },
  { id: "high", name: "High priority", icon: Flame },
  { id: "completed", name: "Completed", icon: CheckCircle2 },
];

const Sidebar = ({ view, counts, onView, rail }: SidebarProps) => {
  const { user } = useUser();

  // Rail mode: icons only below 2xl, full sidebar on wide screens
  const text = rail ? "hidden 2xl:inline" : "";
  const row = rail ? "justify-center 2xl:justify-start" : "";

  return (
    <div
      className={cn(
        "sidebar_inner flex h-full flex-col gap-7 p-5",
        rail && "items-center px-3 2xl:items-stretch 2xl:px-5",
      )}
    >
      <Logo nameClass={text} />

      {/* Views */}
      <nav className="flex flex-col gap-1.5" aria-label="Views">
        {navLinks.map((item) => (
          <button
            key={item.id}
            onClick={() => onView(item.id)}
            aria-current={view === item.id ? "page" : undefined}
            aria-label={rail ? item.name : undefined}
            title={rail ? item.name : undefined}
            className={cn(
              "flex items-center gap-3 rounded-xl px-3 py-2.5 text-[14px] font-semibold text-muted-foreground transition hover:text-foreground",
              row,
              view === item.id && "text-primary neu-inset hover:text-primary",
            )}
          >
            <item.icon className="size-[18px] shrink-0" aria-hidden />
            <span className={text}>{item.name}</span>
            <span className={cn("ml-auto text-[12px] tabular-nums", text)}>
              {counts[item.id]}
            </span>
          </button>
        ))}
      </nav>

      {/* User */}
      {user && (
        <div
          className={cn(
            "mt-auto flex items-center gap-3 rounded-2xl p-3 neu-sm",
            rail && "p-1.5 2xl:p-3",
          )}
        >
          <UserButton />
          <div className={cn("min-w-0", rail && "hidden 2xl:block")}>
            <p className="truncate text-[13.5px] font-bold">
              {user.fullName || user.username || "You"}
            </p>
            <p className="truncate text-[12px] text-muted-foreground">
              {user.primaryEmailAddress?.emailAddress}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Sidebar;
