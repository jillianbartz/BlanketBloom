import { describe, expect, it } from "vitest";
import { DEFAULT_PATTERN_ID, findPattern, patterns } from "./patterns";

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

  it("finds a pattern's full data by id, or undefined for an unknown id", () => {
    expect(findPattern("striped")).toEqual({
      id: "striped",
      name: "Striped",
      graphic: "stripes",
      colorsNeeded: 2,
    });
    expect(findPattern("not-a-pattern")).toBeUndefined();
  });

  it("uses Solid, which needs 1 color, as the default pattern", () => {
    expect(findPattern(DEFAULT_PATTERN_ID)?.name).toBe("Solid");
    expect(findPattern(DEFAULT_PATTERN_ID)?.colorsNeeded).toBe(1);
  });

  it("needs 2 colors for Striped and Border", () => {
    expect(findPattern("striped")?.colorsNeeded).toBe(2);
    expect(findPattern("border")?.colorsNeeded).toBe(2);
  });
});
