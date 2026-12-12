import { Suspense } from "react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { auth } from "@clerk/nextjs/server";
import { getTasks } from "@/lib/tasks";
import Board from "@/components/board/BoardClient";
import BoardSkeleton from "@/components/board/BoardSkeleton";

export const metadata: Metadata = {
  title: "Board · Taskflow",
};

// Reads the session, so it streams in behind the skeleton
const BoardData = async () => {
  const { userId } = await auth();
  if (!userId) redirect("/sign-in");

  const tasks = await getTasks(userId);
  return <Board initialTasks={tasks} />;
};

export default function BoardPage() {
  return (
    <Suspense fallback={<BoardSkeleton />}>
      <BoardData />
    </Suspense>
  );
}
