import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { DEFAULT_PALETTE, type Palette } from "../data/palette";
import ColorPalette from "./ColorPalette";

function renderPalette(palette: Palette = DEFAULT_PALETTE) {
  const onColorChange = vi.fn();
  const onDeleteSecondColor = vi.fn();
  render(
    <ColorPalette
      palette={palette}
      onColorChange={onColorChange}
      onDeleteSecondColor={onDeleteSecondColor}
    />,
  );
  return { onColorChange, onDeleteSecondColor };
}

const box = (name: RegExp) => screen.getByRole("radio", { name });
const swatch = (name: RegExp) => box(name).nextElementSibling;
const caption = (name: RegExp) => box(name).parentElement?.lastElementChild;
const field = () => screen.getByRole("textbox", { name: "HEX" });

describe("ColorPalette", () => {
  it("shows the Color palette heading", () => {
    renderPalette();
    expect(
      screen.getByRole("heading", { level: 2, name: "Color palette" }),
    ).toBeInTheDocument();
  });

  it("shows color-1 on the left with its hex code, and color-2 empty", () => {
    renderPalette();
    expect(
      screen.getAllByRole("radio").map((radio) => radio.ariaLabel),
    ).toEqual(["Color 1: #527553", "Color 2: empty"]);
    expect(swatch(/Color 1/)).toHaveStyle({ backgroundColor: "#527553" });
    expect(caption(/Color 1/)).toHaveTextContent("#527553");
    expect(swatch(/Color 2/)).not.toHaveAttribute("style");
    expect(caption(/Color 2/)?.textContent).toBe("#");
  });

  it("starts with color-1 selected and highlighted", () => {
    renderPalette();
    expect(box(/Color 1/)).toBeChecked();
    expect(box(/Color 2/)).not.toBeChecked();
    expect(swatch(/Color 1/)).toHaveClass("border-light-green");
    expect(swatch(/Color 2/)).toHaveClass("border-pink");
    expect(field()).toHaveValue("#527553");
  });

  it("moves the selection, highlight and picker to the clicked box", () => {
    renderPalette({ "color-1": "#112233", "color-2": "#AABBCC" });
    fireEvent.click(swatch(/Color 2/) as Element);
    expect(box(/Color 1/)).not.toBeChecked();
    expect(box(/Color 2/)).toBeChecked();
    expect(swatch(/Color 1/)).toHaveClass("border-pink");
    expect(swatch(/Color 2/)).toHaveClass("border-light-green");
    expect(field()).toHaveValue("#AABBCC");

    fireEvent.click(swatch(/Color 1/) as Element);
    expect(field()).toHaveValue("#112233");
  });

  it("shows white in the picker for the empty box without filling it", () => {
    const { onColorChange } = renderPalette();
    fireEvent.click(swatch(/Color 2/) as Element);
    expect(field()).toHaveValue("#FFFFFF");
    expect(caption(/Color 2/)?.textContent).toBe("#");
    expect(onColorChange).not.toHaveBeenCalled();
  });

  it("changes only the selected box's color", () => {
    const { onColorChange } = renderPalette();
    fireEvent.change(field(), { target: { value: "#B05A7A" } });
    expect(onColorChange).toHaveBeenLastCalledWith("color-1", "#B05A7A");

    fireEvent.click(box(/Color 2/));
    fireEvent.change(field(), { target: { value: "#8F572F" } });
    expect(onColorChange).toHaveBeenLastCalledWith("color-2", "#8F572F");
    expect(onColorChange).toHaveBeenCalledTimes(2);
  });

  it("has no delete button while color-2 is empty", () => {
    renderPalette();
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("has a delete button for color-2 only", () => {
    const { onDeleteSecondColor } = renderPalette({
      "color-1": "#112233",
      "color-2": "#AABBCC",
    });
    // getByRole fails if there is more than one button.
    const button = screen.getByRole("button");
    expect(button).toHaveAccessibleName("Delete Color 2");
    expect(button).toHaveTextContent("Delete");
    fireEvent.click(button);
    expect(onDeleteSecondColor).toHaveBeenCalledTimes(1);
  });
});
