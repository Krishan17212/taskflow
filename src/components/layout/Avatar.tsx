"use client";

import { useUser } from "@clerk/nextjs";
import { cn } from "@/lib/utils";

// First + last name initials, falls back to username or email
export const getInitials = (user: ReturnType<typeof useUser>["user"]) => {
  if (!user) return "";
  const first = user.firstName?.trim()[0] ?? "";
  const last = user.lastName?.trim()[0] ?? "";
  if (first || last) return (first + last).toUpperCase();
  const name = user.username || user.primaryEmailAddress?.emailAddress || "";
  return name.slice(0, 2).toUpperCase();
};

const Avatar = ({ className }: { className?: string }) => {
  const { user } = useUser();

  if (user?.hasImage) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={user.imageUrl}
        alt=""
        className={cn(
          "size-9 shrink-0 rounded-full object-cover neu-sm",
          className,
        )}
      />
    );
  }

  return (
    <span
      aria-hidden
      className={cn(
        "grid size-9 shrink-0 place-items-center rounded-full bg-background text-[13px] font-extrabold tracking-wide text-primary neu-sm",
        className,
      )}
    >
      {getInitials(user)}
    </span>
  );
};

export default Avatar;
