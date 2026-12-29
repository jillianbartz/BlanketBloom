/** A 6-digit hex code such as "#527553", or null when the box is empty. */
export type PaletteColor = string | null;

/** The user's colors. color-1 is the left box, color-2 is the right box. */
export type Palette = {
  "color-1": PaletteColor;
  "color-2": PaletteColor;
};

const DEFAULT_COLOR = "#527553";

/** The palette when the page opens or is refreshed: green, and one empty box. */
export const DEFAULT_PALETTE: Palette = {
  "color-1": DEFAULT_COLOR,
  "color-2": null,
};

/** The picker starts on the same green as color-1. */
export const DEFAULT_PICKER_COLOR: string = DEFAULT_COLOR;

/** True for "#" followed by exactly 6 hex digits, in upper or lower case. */
export function isHexCode(value: string): boolean {
  return /^#[0-9a-f]{6}$/i.test(value);
}
