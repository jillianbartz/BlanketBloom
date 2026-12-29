import { describe, expect, it } from "vitest";
import {
  DEFAULT_STITCH_ID,
  findStitch,
  stitchImageUrl,
  stitches,
} from "./stitches";

// Every file in /assets, found by Vite at build time. A path is only listed
// if the file really exists.
const assetFiles = new Set(
  Object.keys(import.meta.glob("../../assets/*")).map((key) =>
    key.replace("../../", ""),
  ),
);

describe("stitches", () => {
  it("has the 6 stitches from the story, in design order", () => {
    expect(stitches.map((stitch) => stitch.name)).toEqual([
      "Half Double",
      "Granny",
      "Moss",
      "Suzette",
      "Waffle",
      "Alpine",
    ]);
  });

  it("has unique ids", () => {
    const ids = stitches.map((stitch) => stitch.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it.each(stitches)("$name has an id, a name and an image", (stitch) => {
    expect(stitch.id.trim()).not.toBe("");
    expect(stitch.name.trim()).not.toBe("");
    expect(stitch.image.trim()).not.toBe("");
  });

  it.each(stitches)("$name image exists in /assets", (stitch) => {
    expect(assetFiles.has(stitch.image)).toBe(true);
    expect(stitchImageUrl(stitch)).toBeTruthy();
  });

  it.each(stitches)('$name image is named "<stitch name>-stitch"', (stitch) => {
    const expected = `assets/${stitch.name.replaceAll(" ", "-")}-stitch.png`;
    expect(stitch.image).toBe(expected);
  });

  it("throws a clear error for a missing image", () => {
    expect(() =>
      stitchImageUrl({ id: "x", name: "Missing", image: "assets/nope.png" }),
    ).toThrow("No image file found for Missing");
  });

  it("finds a stitch's full data by id", () => {
    expect(findStitch("suzette")).toEqual({
      id: "suzette",
      name: "Suzette",
      image: "assets/Suzette-stitch.png",
    });
  });

  it("returns undefined for an unknown id", () => {
    expect(findStitch("not-a-stitch")).toBeUndefined();
  });

  it("has a default stitch id that matches a stitch in the data", () => {
    expect(findStitch(DEFAULT_STITCH_ID)).toBeDefined();
  });

  it("uses Half Double as the default stitch", () => {
    expect(findStitch(DEFAULT_STITCH_ID)?.name).toBe("Half Double");
  });
});
