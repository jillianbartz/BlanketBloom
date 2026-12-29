import type { Palette, PaletteColor } from "../data/palette";

type ColorBoxProps = {
  /** Name for screen readers, such as "Color 1". */
  label: string;
  color: PaletteColor;
};

function ColorBox({ label, color }: ColorBoxProps) {
  return (
    <li className="flex flex-col gap-2">
      {/* The color can be any hex code, so it can't be a Tailwind class. */}
      <div
        className={`h-[152px] rounded-[10px] border ${color ? "border-light-green" : "border-pink"}`}
        style={{ backgroundColor: color ?? undefined }}
      />
      <p className="text-[11px] leading-[1.45]">
        <span className="sr-only">
          {label}: {color ?? "empty"}
        </span>
        <span aria-hidden="true">{color ?? "#"}</span>
      </p>
    </li>
  );
}

type ColorPaletteProps = {
  palette: Palette;
};

// Display only. Choosing and changing colors come in later stories.
function ColorPalette({ palette }: ColorPaletteProps) {
  return (
    <section
      aria-labelledby="color-palette-heading"
      className="flex flex-col gap-[14px]"
    >
      <h2
        id="color-palette-heading"
        className="font-display text-[25.5px] leading-[31.9px] font-normal"
      >
        Color palette
      </h2>
      {/* The third column is for the hex code picker, added in BB-14. */}
      <ul className="grid grid-cols-3 gap-[14px]">
        <ColorBox label="Color 1" color={palette["color-1"]} />
        <ColorBox label="Color 2" color={palette["color-2"]} />
      </ul>
    </section>
  );
}

export default ColorPalette;
