"use client";

import dynamic from "next/dynamic";
import BoardSkeleton from "./BoardSkeleton";

// Client only: "today", overdue and the greeting depend on the user's timezone
const BoardClient = dynamic(() => import("./Board"), {
  ssr: false,
  loading: () => <BoardSkeleton />,
});

export default BoardClient;
