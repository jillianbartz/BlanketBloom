export type Stitch = {
  /** Stable key, used later for selection and instructions. */
  id: string;
  /** Display name, shown under the photo and used as its alt text. */
  name: string;
  /** Repo path of the close-up photo, named "<stitch name>-stitch". */
  image: string;
};

// The 6 stitches in BB-1, in the order the Figma design shows them.
export const stitches: readonly Stitch[] = [
  {
    id: "half-double",
    name: "Half Double",
    image: "assets/Half-Double-stitch.png",
  },
  { id: "granny", name: "Granny", image: "assets/Granny-stitch.png" },
  { id: "moss", name: "Moss", image: "assets/Moss-stitch.png" },
  { id: "suzette", name: "Suzette", image: "assets/Suzette-stitch.png" },
  { id: "waffle", name: "Waffle", image: "assets/Waffle-stitch.png" },
  { id: "alpine", name: "Alpine", image: "assets/Alpine-stitch.png" },
];

// Vite turns each matching file into a URL the browser can load.
const stitchImageUrls = import.meta.glob<string>("../../assets/*-stitch.png", {
  eager: true,
  query: "?url",
  import: "default",
});

/** Returns the browser URL for a stitch's photo. */
export function stitchImageUrl(stitch: Stitch): string {
  const url = stitchImageUrls[`../../${stitch.image}`];
  if (!url) {
    throw new Error(`No image file found for ${stitch.name}: ${stitch.image}`);
  }
  return url;
}

/** Looks up a stitch's full data by its id. Returns undefined for an unknown id. */
export function findStitch(id: string): Stitch | undefined {
  return stitches.find((stitch) => stitch.id === id);
}

/** The stitch selected when the page opens or is refreshed. */
export const DEFAULT_STITCH_ID = "half-double";
