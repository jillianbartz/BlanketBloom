import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { DEFAULT_PALETTE } from "../data/palette";
import ColorPalette from "./ColorPalette";

function boxes() {
  return within(
    screen.getByRole("region", { name: "Color palette" }),
  ).getAllByRole("listitem");
}

describe("ColorPalette", () => {
  it("shows the Color palette heading", () => {
    render(<ColorPalette palette={DEFAULT_PALETTE} />);
    expect(
      screen.getByRole("heading", { level: 2, name: "Color palette" }),
    ).toBeInTheDocument();
  });

  it("shows color-1 on the left, filled, with its hex code below", () => {
    render(<ColorPalette palette={DEFAULT_PALETTE} />);
    const [left] = boxes();
    expect(left.firstElementChild).toHaveStyle({ backgroundColor: "#527553" });
    expect(within(left).getByText("#527553")).toBeInTheDocument();
    expect(within(left).getByText("Color 1: #527553")).toBeInTheDocument();
  });

  it("shows color-2 on the right, empty, with # below", () => {
    render(<ColorPalette palette={DEFAULT_PALETTE} />);
    expect(boxes()).toHaveLength(2);
    const right = boxes()[1];
    expect(right.firstElementChild).not.toHaveAttribute("style");
    expect(right.firstElementChild).toHaveClass("border-pink");
    expect(within(right).getByText("#")).toBeInTheDocument();
    expect(within(right).getByText("Color 2: empty")).toBeInTheDocument();
  });

  it("shows whichever colors the palette holds", () => {
    render(
      <ColorPalette palette={{ "color-1": "#112233", "color-2": "#AABBCC" }} />,
    );
    const [left, right] = boxes();
    expect(left.firstElementChild).toHaveStyle({ backgroundColor: "#112233" });
    expect(right.firstElementChild).toHaveStyle({ backgroundColor: "#AABBCC" });
    expect(within(right).getByText("#AABBCC")).toBeInTheDocument();
  });

  it("does nothing when a box is clicked", () => {
    const { container } = render(<ColorPalette palette={DEFAULT_PALETTE} />);
    const before = container.innerHTML;
    for (const box of boxes()) {
      fireEvent.click(box.firstElementChild as Element);
    }
    expect(container.innerHTML).toBe(before);
  });

  it("does not change the boxes when a color is chosen in the picker", () => {
    render(<ColorPalette palette={DEFAULT_PALETTE} />);
    const before = boxes().map((box) => box.innerHTML);
    const field = screen.getByRole("textbox", { name: "HEX" });
    expect(field).toHaveValue("#527553");

    fireEvent.change(field, { target: { value: "#AABBCC" } });
    expect(field).toHaveValue("#AABBCC");
    expect(boxes().map((box) => box.innerHTML)).toEqual(before);
  });
});
