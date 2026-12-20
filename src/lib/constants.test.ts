import { describe, expect, it } from "vitest";
import { columns, labelColor, labels, priorities } from "./constants";

describe("labelColor", () => {
  it("gives the color of a known label", () => {
    expect(labelColor("Bug")).toBe("#ef4444");
    expect(labelColor("Design")).toBe("#ec4899");
  });

  it("falls back to the muted color", () => {
    expect(labelColor("Nope")).toBe("var(--muted-foreground)");
    expect(labelColor(null)).toBe("var(--muted-foreground)");
    expect(labelColor(undefined)).toBe("var(--muted-foreground)");
  });
});

describe("labels", () => {
  it("has no duplicate names", () => {
    const names = labels.map((item) => item.name);
    expect(new Set(names).size).toBe(names.length);
  });
});

describe("label colors", () => {
  it("are all hex colors", () => {
    labels.forEach((item) => {
      expect(item.color).toMatch(/^#[0-9a-f]{6}$/);
    });
  });
});

describe("columns", () => {
  it("keeps the board order", () => {
    expect(columns.map((column) => column.id)).toEqual([
      "TODO",
      "IN_PROGRESS",
      "PENDING",
      "COMPLETED",
    ]);
  });
});

describe("column colors", () => {
  it("are all css variables", () => {
    columns.forEach((column) => {
      expect(column.color).toMatch(/^var\(--col-[a-z]+\)$/);
    });
  });
});

describe("priorities", () => {
  it("lists high first", () => {
    expect(priorities.map((item) => item.id)).toEqual([
      "HIGH",
      "MEDIUM",
      "LOW",
    ]);
  });
});
