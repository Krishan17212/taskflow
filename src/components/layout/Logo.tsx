import Link from "next/link";
import { cn } from "@/lib/utils";

const Logo = ({
  className,
  nameClass,
}: {
  className?: string;
  nameClass?: string;
}) => {
  return (
    <Link
      href="/board"
      className={cn("flex items-center gap-2.5 text-[17px] font-bold", className)}
    >
      <span className="grid size-8 place-items-center rounded-[10px] bg-primary text-primary-foreground neu-sm">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinejoin="round"
          className="size-[17px]"
          aria-hidden
        >
          <rect x="3" y="4" width="5" height="16" rx="1.5" />
          <rect x="10" y="4" width="5" height="10" rx="1.5" />
          <rect x="17" y="4" width="4" height="6" rx="1.5" />
        </svg>
      </span>
      <span className={nameClass}>Taskflow</span>
    </Link>
  );
};

export default Logo;
