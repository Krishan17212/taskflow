import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getStats } from "./stats";
import type { TaskWithChecklist } from "./types";

// Wednesday, noon
const now = new Date(2026, 11, 16, 12, 0, 0);

const makeTask = (extra: Partial<TaskWithChecklist>) =>
  ({
    id: "1",
    title: "Task",
    status: "TODO",
    dueDate: null,
    completedAt: null,
    checklist: [],
    ...extra,
  }) as TaskWithChecklist;

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(now);
});

afterEach(() => {
  vi.useRealTimers();
});

describe("getStats", () => {
  it("is all zeros for an empty board", () => {
    expect(getStats([])).toEqual({
      total: 0,
      completed: 0,
      dueToday: 0,
      thisWeek: 0,
      percent: 0,
    });
  });

  it("rounds the progress percent", () => {
    const tasks = [
      makeTask({ id: "1", status: "COMPLETED" }),
      makeTask({ id: "2" }),
      makeTask({ id: "3" }),
    ];
    expect(getStats(tasks).percent).toBe(33);
  });

  it("counts open tasks due today only", () => {
    const today = new Date(2026, 11, 16, 18);
    const tasks = [
      makeTask({ id: "1", dueDate: today }),
      makeTask({ id: "2", dueDate: today, status: "COMPLETED" }),
      makeTask({ id: "3", dueDate: new Date(2026, 11, 20) }),
    ];
    expect(getStats(tasks).dueToday).toBe(1);
  });

  it("counts tasks completed since Monday", () => {
    const tasks = [
      makeTask({
        id: "1",
        status: "COMPLETED",
        completedAt: new Date(2026, 11, 15),
      }),
      makeTask({
        id: "2",
        status: "COMPLETED",
        completedAt: new Date(2026, 11, 10),
      }),
    ];
    expect(getStats(tasks).thisWeek).toBe(1);
  });
});
