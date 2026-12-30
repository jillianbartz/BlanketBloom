/** A 6-digit hex code such as "#527553", or null when the box is empty. */
export type PaletteColor = string | null;

/** The user's colors. color-1 is the left box, color-2 is the right box. */
export type Palette = {
  "color-1": PaletteColor;
  "color-2": PaletteColor;
};

/** Which of the two colors: "color-1" or "color-2". */
export type PaletteSlot = keyof Palette;

/** The palette when the page opens or is refreshed: green, and one empty box. */
export const DEFAULT_PALETTE: Palette = {
  "color-1": "#527553",
  "color-2": null,
};

/** How many colors the palette has: 1 or 2. */
export function countColors(palette: Palette): number {
  return Object.values(palette).filter((color) => color !== null).length;
}

/** What the picker shows while the empty box is selected. */
export const EMPTY_PICKER_COLOR = "#FFFFFF";

/** True for "#" followed by exactly 6 hex digits, in upper or lower case. */
export function isHexCode(value: string): boolean {
  return /^#[0-9a-f]{6}$/i.test(value);
}

/**
 * Returns the palette with one color changed and the other left alone. Anything
 * other than a 6-digit hex code is ignored.
 */
export function setPaletteColor(
  palette: Palette,
  slot: PaletteSlot,
  color: string,
): Palette {
  return isHexCode(color) ? { ...palette, [slot]: color } : palette;
}

/**
 * Returns the palette with color-2 emptied. color-1 can't be deleted, so the
 * palette always has at least one color.
 */
export function clearSecondColor(palette: Palette): Palette {
  return { ...palette, "color-2": null };
}
