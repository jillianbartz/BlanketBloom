import { describe, expect, it } from "vitest";
import {
  clearSecondColor,
  countColors,
  DEFAULT_PALETTE,
  isHexCode,
  setPaletteColor,
} from "./palette";

describe("palette", () => {
  it("has exactly the fields color-1 and color-2", () => {
    expect(Object.keys(DEFAULT_PALETTE)).toEqual(["color-1", "color-2"]);
  });

  it("holds a valid 6-digit hex code or empty in each field", () => {
    for (const color of Object.values(DEFAULT_PALETTE)) {
      expect(color === null || isHexCode(color)).toBe(true);
    }
  });

  it("defaults to green in color-1 and empty in color-2", () => {
    expect(DEFAULT_PALETTE).toEqual({ "color-1": "#527553", "color-2": null });
  });
});

describe("isHexCode", () => {
  it.each(["#527553", "#FFF3E7", "#fff3e7"])("accepts %s", (value) => {
    expect(isHexCode(value)).toBe(true);
  });

  it.each(["", "#", "527553", "#FFF", "#52755", "#5275530", "#GGGGGG"])(
    "rejects %j",
    (value) => {
      expect(isHexCode(value)).toBe(false);
    },
  );
});

describe("setPaletteColor", () => {
  const start = { "color-1": "#112233", "color-2": "#445566" };

  it("changes color-1 and leaves color-2 alone", () => {
    const next = setPaletteColor(start, "color-1", "#AABBCC");
    expect(next).toEqual({ "color-1": "#AABBCC", "color-2": "#445566" });
  });

  it("changes color-2 and leaves color-1 alone", () => {
    const next = setPaletteColor(start, "color-2", "#AABBCC");
    expect(next).toEqual({ "color-1": "#112233", "color-2": "#AABBCC" });
  });

  it("fills the empty color-2", () => {
    const next = setPaletteColor(DEFAULT_PALETTE, "color-2", "#FFFFFF");
    expect(next).toEqual({ "color-1": "#527553", "color-2": "#FFFFFF" });
  });

  it.each(["", "#", "#ABC", "#ABCDE", "AABBCC", "#GGGGGG"])(
    "ignores the invalid code %j",
    (value) => {
      expect(setPaletteColor(start, "color-1", value)).toEqual(start);
    },
  );

  it("allows both colors to be the same", () => {
    const next = setPaletteColor(start, "color-2", "#112233");
    expect(next).toEqual({ "color-1": "#112233", "color-2": "#112233" });
  });
});

describe("countColors", () => {
  it("counts 1 color by default and 2 once color-2 is set", () => {
    expect(countColors(DEFAULT_PALETTE)).toBe(1);
    expect(
      countColors(setPaletteColor(DEFAULT_PALETTE, "color-2", "#8F572F")),
    ).toBe(2);
  });
});

describe("clearSecondColor", () => {
  it("empties color-2 and leaves color-1 alone", () => {
    const start = { "color-1": "#112233", "color-2": "#445566" };
    expect(clearSecondColor(start)).toEqual({
      "color-1": "#112233",
      "color-2": null,
    });
  });
});
