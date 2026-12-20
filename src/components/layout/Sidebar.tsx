"use client";

import { useUser } from "@clerk/nextjs";
import {
  AlarmClock,
  CalendarClock,
  CheckCircle2,
  Flame,
  LayoutGrid,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { labels } from "@/lib/constants";
import Avatar from "./Avatar";
import Logo from "./Logo";

export type View = "board" | "today" | "overdue" | "high" | "completed";

type SidebarProps = {
  view: View;
  label: string | null;
  counts: Record<View, number>;
  labelCounts: Record<string, number>;
  onView: (view: View) => void;
  onLabel: (label: string | null) => void;
  rail?: boolean;
};

const navLinks: { id: View; name: string; icon: typeof LayoutGrid }[] = [
  { id: "board", name: "Board", icon: LayoutGrid },
  { id: "today", name: "Due today", icon: CalendarClock },
  { id: "overdue", name: "Overdue", icon: AlarmClock },
  { id: "high", name: "High priority", icon: Flame },
  { id: "completed", name: "Completed", icon: CheckCircle2 },
];

const Sidebar = ({
  view,
  label,
  counts,
  labelCounts,
  onView,
  onLabel,
  rail,
}: SidebarProps) => {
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

      {/* Labels */}
      <div>
        <p
          className={cn(
            "mb-2 px-3 text-[11px] font-bold tracking-widest text-muted-foreground uppercase",
            text,
          )}
        >
          Labels
        </p>
        <div className="flex flex-col gap-0.5" role="group" aria-label="Labels">
          {labels.map((item) => (
            <button
              key={item.name}
              onClick={() => onLabel(label === item.name ? null : item.name)}
              aria-pressed={label === item.name}
              aria-label={rail ? item.name : undefined}
              title={rail ? item.name : undefined}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3 py-2 text-[13.5px] font-medium text-muted-foreground transition hover:text-foreground",
                row,
                label === item.name && "text-foreground neu-inset",
              )}
            >
              <span
                className="size-2.5 shrink-0 rounded-full"
                style={{ background: item.color }}
                aria-hidden
              />
              <span className={text}>{item.name}</span>
              <span className={cn("ml-auto text-[12px] tabular-nums", text)}>
                {labelCounts[item.name] ?? 0}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* User */}
      {user && (
        <div
          className={cn(
            "mt-auto flex items-center gap-3 rounded-2xl p-3 neu-sm",
            rail && "p-1.5 2xl:p-3",
          )}
        >
          <Avatar />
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
