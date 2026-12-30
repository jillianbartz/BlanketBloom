import { describe, expect, it } from "vitest";
import { patterns } from "./patterns";

describe("patterns", () => {
  it("has the 3 patterns from the story, in design order", () => {
    expect(patterns.map((pattern) => pattern.name)).toEqual([
      "Solid",
      "Striped",
      "Border",
    ]);
  });

  it("has a different id and graphic for each pattern", () => {
    expect(new Set(patterns.map((pattern) => pattern.id)).size).toBe(3);
    expect(new Set(patterns.map((pattern) => pattern.graphic)).size).toBe(3);
  });
});
