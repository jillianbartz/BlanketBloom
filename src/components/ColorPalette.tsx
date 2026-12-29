import { useRef, useState, type Ref } from "react";
import {
  EMPTY_PICKER_COLOR,
  type Palette,
  type PaletteColor,
  type PaletteSlot,
} from "../data/palette";
import ColorPicker from "./ColorPicker";

type ColorBoxProps = {
  /** Name for screen readers, such as "Color 1". */
  label: string;
  color: PaletteColor;
  selected: boolean;
  onSelect: () => void;
  /** Shows a Delete button while the box has a color. */
  onDelete?: () => void;
  inputRef?: Ref<HTMLInputElement>;
};

// Each box is a radio option, like the stitch cards: one is always selected,
// and clicking the selected one again changes nothing.
function ColorBox({
  label,
  color,
  selected,
  onSelect,
  onDelete,
  inputRef,
}: ColorBoxProps) {
  return (
    <div className="relative self-start">
      <label className="flex cursor-pointer flex-col gap-2">
        <input
          ref={inputRef}
          type="radio"
          name="palette-color"
          checked={selected}
          onChange={onSelect}
          aria-label={`${label}: ${color ?? "empty"}`}
          className="peer sr-only"
        />
        {/* The color can be any hex code, so it can't be a Tailwind class. */}
        <span
          className={`block h-[152px] rounded-[10px] border outline-offset-2 outline-dark-green peer-focus-visible:outline-2 ${selected ? "border-light-green" : "border-pink"}`}
          style={{ backgroundColor: color ?? undefined }}
        />
        {/* Hidden from screen readers: the radio already gives the hex code.
            Always as tall as the Delete button, so the text never moves. */}
        <span
          aria-hidden="true"
          className="flex h-6 items-center text-[11px] leading-[1.45]"
        >
          {color ?? "#"}
        </span>
      </label>
      {/* Outside the label, so clicking Delete doesn't also select the box. */}
      {onDelete && color && (
        <button
          type="button"
          onClick={onDelete}
          aria-label={`Delete ${label}`}
          className="absolute right-0 bottom-0 h-6 w-14 cursor-pointer rounded-lg bg-dark-green text-[11px] leading-4 font-medium text-cream outline-offset-2 outline-dark-green focus-visible:outline-2"
        >
          Delete
        </button>
      )}
    </div>
  );
}

type ColorPaletteProps = {
  palette: Palette;
  onColorChange: (slot: PaletteSlot, color: string) => void;
  onDeleteSecondColor: () => void;
};

function ColorPalette({
  palette,
  onColorChange,
  onDeleteSecondColor,
}: ColorPaletteProps) {
  // The box the picker edits. The left box is selected on page load.
  const [selectedSlot, setSelectedSlot] = useState<PaletteSlot>("color-1");
  const firstColorRef = useRef<HTMLInputElement>(null);

  function handleDelete() {
    onDeleteSecondColor();
    setSelectedSlot("color-1");
    // The Delete button disappears, so give keyboard users a place to go on from.
    firstColorRef.current?.focus();
  }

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
      <div className="grid grid-cols-3 gap-[14px]">
        <div
          role="radiogroup"
          aria-label="Color to edit"
          className="col-span-2 grid grid-cols-2 gap-[14px]"
        >
          <ColorBox
            label="Color 1"
            color={palette["color-1"]}
            selected={selectedSlot === "color-1"}
            onSelect={() => setSelectedSlot("color-1")}
            inputRef={firstColorRef}
          />
          <ColorBox
            label="Color 2"
            color={palette["color-2"]}
            selected={selectedSlot === "color-2"}
            onSelect={() => setSelectedSlot("color-2")}
            onDelete={handleDelete}
          />
        </div>
        {/* Selecting the empty box shows white here but doesn't fill the box. */}
        <ColorPicker
          color={palette[selectedSlot] ?? EMPTY_PICKER_COLOR}
          onChange={(color) => onColorChange(selectedSlot, color)}
        />
      </div>
    </section>
  );
}

export default ColorPalette;
