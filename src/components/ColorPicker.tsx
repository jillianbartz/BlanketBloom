import { useState, type ClipboardEvent, type FocusEvent } from "react";
import { HexColorInput, HexColorPicker } from "react-colorful";
import { isHexCode } from "../data/palette";
import "./ColorPicker.css";

type ColorPickerProps = {
  /** The chosen color, as a 6-digit hex code. */
  color: string;
  /** Called with a valid 6-digit hex code, in capitals, on every change. */
  onChange: (color: string) => void;
};

function ColorPicker({ color, onChange }: ColorPickerProps) {
  const [inputKey, setInputKey] = useState(0);

  // The plugin also accepts 3-digit codes, so typing "#527553" would jump to
  // another color at "#527". Only full 6-digit codes are passed on.
  function handleChange(value: string) {
    if (isHexCode(value)) onChange(value.toUpperCase());
  }

  // The plugin keeps any hex digits it finds in pasted text, so pasting
  // "rgb(82, 117, 83)" would give #B82117. Only hex digits can be pasted.
  function handlePaste(event: ClipboardEvent<HTMLInputElement>) {
    const text = event.clipboardData.getData("text").trim();
    if (!/^#?[0-9a-f]{1,6}$/i.test(text)) event.preventDefault();
  }

  // Leaving the field with an incomplete code goes back to the chosen color.
  // The plugin keeps 3-digit codes, so a new key makes the field start over.
  function handleBlur(event: FocusEvent<HTMLInputElement>) {
    if (!isHexCode(event.target.value)) setInputKey((key) => key + 1);
  }

  return (
    <div
      role="group"
      aria-label="Color picker"
      className="color-picker flex flex-col gap-[10px] pt-[6px]"
    >
      <HexColorPicker color={color} onChange={handleChange} />
      <label className="flex h-[39px] items-center gap-[10px] rounded-lg border border-pink px-[10px] leading-[1.45] outline-offset-2 outline-dark-green focus-within:outline-2">
        <span className="text-[10px] font-medium">HEX</span>
        <HexColorInput
          key={inputKey}
          color={color}
          onChange={handleChange}
          onBlur={handleBlur}
          onPaste={handlePaste}
          prefixed
          autoComplete="off"
          className="min-w-0 flex-1 text-right text-xs uppercase outline-none"
        />
      </label>
    </div>
  );
}

export default ColorPicker;
