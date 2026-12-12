import "server-only";
import { prisma } from "./prisma";

export const getTasks = async (userId: string) => {
  return prisma.task.findMany({
    where: { userId },
    include: { checklist: { orderBy: { position: "asc" } } },
    orderBy: { position: "asc" },
  });
};
