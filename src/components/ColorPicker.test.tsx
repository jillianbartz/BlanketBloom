import { fireEvent, render, screen } from "@testing-library/react";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import ColorPicker from "./ColorPicker";

// Holds the color like the real page does, and reports each change.
function renderPicker(start = "#527553") {
  const onChange = vi.fn();
  function Harness() {
    const [color, setColor] = useState(start);
    return (
      <ColorPicker
        color={color}
        onChange={(next) => {
          onChange(next);
          setColor(next);
        }}
      />
    );
  }
  render(<Harness />);
  return onChange;
}

// Looked up each time, because the field can be replaced when it loses focus.
const field = () => screen.getByRole("textbox", { name: "HEX" });
const type = (value: string) =>
  fireEvent.change(field(), { target: { value } });

describe("ColorPicker", () => {
  it("shows the color area, hue bar and current hex code", () => {
    renderPicker();
    expect(screen.getByRole("slider", { name: "Color" })).toBeInTheDocument();
    expect(screen.getByRole("slider", { name: "Hue" })).toBeInTheDocument();
    expect(field()).toHaveValue("#527553");
  });

  it("chooses a typed 6-digit code and moves the sliders to it", () => {
    const onChange = renderPicker();
    type("#0000FF");
    expect(onChange).toHaveBeenCalledExactlyOnceWith("#0000FF");
    expect(screen.getByRole("slider", { name: "Hue" })).toHaveAttribute(
      "aria-valuenow",
      "240",
    );
  });

  it("reports codes in capitals", () => {
    const onChange = renderPicker();
    type("#aabbcc");
    expect(onChange).toHaveBeenCalledWith("#AABBCC");
    expect(field()).toHaveValue("#AABBCC");
  });

  it.each(["#", "#5", "#ABC", "#ABCD", "#ABCDE"])(
    "ignores the incomplete code %s and goes back when the field is left",
    (value) => {
      const onChange = renderPicker();
      type(value);
      expect(field()).toHaveValue(value);
      fireEvent.blur(field());
      expect(field()).toHaveValue("#527553");
      expect(onChange).not.toHaveBeenCalled();
    },
  );

  // fireEvent returns false when the paste is blocked.
  const paste = (text: string) =>
    fireEvent.paste(field(), { clipboardData: { getData: () => text } });

  it.each(["#B05A7A", "b05a7a", " #B05A7A\n", "B05"])(
    "allows pasting the hex digits %j",
    (text) => {
      renderPicker();
      expect(paste(text)).toBe(true);
    },
  );

  it.each(["rgb(82, 117, 83)", "#12345678", "red", "#", ""])(
    "blocks pasting %j, which isn't a hex code",
    (text) => {
      renderPicker();
      expect(paste(text)).toBe(false);
    },
  );

  it("shows the new hex code when a slider moves", () => {
    const onChange = renderPicker("#FF0000");
    fireEvent.keyDown(screen.getByRole("slider", { name: "Hue" }), {
      key: "ArrowRight",
      keyCode: 39,
    });
    expect(onChange).toHaveBeenCalledOnce();
    expect(field()).toHaveValue("#FF4D00");
  });
});
