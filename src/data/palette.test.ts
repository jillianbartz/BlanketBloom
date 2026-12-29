import { describe, expect, it } from "vitest";
import { DEFAULT_PALETTE, isHexCode } from "./palette";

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
