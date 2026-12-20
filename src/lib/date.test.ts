import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  formatDue,
  fromInputDate,
  isOverdue,
  isToday,
  startOfWeek,
  toInputDate,
} from "./date";

// Wednesday, noon
const now = new Date(2026, 11, 16, 12, 0, 0);

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(now);
});

afterEach(() => {
  vi.useRealTimers();
});

describe("isToday", () => {
  it("is true for a time later today", () => {
    expect(isToday(new Date(2026, 11, 16, 23, 30))).toBe(true);
  });

  it("is false for yesterday and empty values", () => {
    expect(isToday(new Date(2026, 11, 15))).toBe(false);
    expect(isToday(null)).toBe(false);
    expect(isToday(undefined)).toBe(false);
  });
});

describe("isOverdue", () => {
  it("is true for a past day", () => {
    expect(isOverdue(new Date(2026, 11, 10))).toBe(true);
  });

  it("is true for late last night", () => {
    expect(isOverdue(new Date(2026, 11, 15, 23, 59))).toBe(true);
  });

  it("is false for today, the future and no date", () => {
    expect(isOverdue(new Date(2026, 11, 16, 8))).toBe(false);
    expect(isOverdue(new Date(2026, 11, 20))).toBe(false);
    expect(isOverdue(null)).toBe(false);
  });
});

describe("formatDue", () => {
  it("says Today and Tomorrow", () => {
    expect(formatDue(new Date(2026, 11, 16))).toBe("Today");
    expect(formatDue(new Date(2026, 11, 17))).toBe("Tomorrow");
  });

  it("says Tomorrow across the new year", () => {
    vi.setSystemTime(new Date(2026, 11, 31, 12, 0, 0));
    expect(formatDue(new Date(2027, 0, 1))).toBe("Tomorrow");
  });

  it("uses a short date for other days", () => {
    expect(formatDue(new Date(2026, 11, 25))).toBe("Dec 25");
  });

  it("is empty with no date", () => {
    expect(formatDue(null)).toBe("");
  });
});

describe("input dates", () => {
  it("turns a date into yyyy-mm-dd", () => {
    expect(toInputDate(new Date(2026, 0, 5))).toBe("2026-01-05");
    expect(toInputDate(null)).toBe("");
  });

  it("reads yyyy-mm-dd back at noon", () => {
    const date = fromInputDate("2026-01-05");
    expect(date?.getHours()).toBe(12);
    expect(toInputDate(date)).toBe("2026-01-05");
    expect(fromInputDate("")).toBeNull();
  });
});

describe("startOfWeek", () => {
  it("is the monday at midnight", () => {
    const start = startOfWeek();
    expect(start.getDay()).toBe(1);
    expect(toInputDate(start)).toBe("2026-12-14");
    expect(start.getHours()).toBe(0);
  });

  it("stays on the same monday on a sunday", () => {
    vi.setSystemTime(new Date(2026, 11, 20, 18, 0, 0));
    expect(toInputDate(startOfWeek())).toBe("2026-12-14");
  });
});
