/** How a pattern card looks and behaves, named after the Figma variants. */
export type PatternState = "Selected" | "Unselected" | "Disabled";

export type Pattern = {
  /** Stable key, used later for selection, the preview and instructions. */
  id: string;
  /** Display name, shown under the graphic. */
  name: string;
  /** Which drawing PatternGraphic shows. */
  graphic: "solid" | "stripes" | "border";
};

// The 3 patterns in BB-3, in the order the Figma design shows them. A pattern's
// state isn't stored here: the page works it out and passes it to each card.
export const patterns: readonly Pattern[] = [
  { id: "solid", name: "Solid", graphic: "solid" },
  { id: "striped", name: "Striped", graphic: "stripes" },
  { id: "border", name: "Border", graphic: "border" },
];

/** Looks up a pattern's full data by its id. Returns undefined for an unknown id. */
export function findPattern(id: string): Pattern | undefined {
  return patterns.find((pattern) => pattern.id === id);
}

/** The pattern selected when the page opens or is refreshed. */
export const DEFAULT_PATTERN_ID = "solid";
