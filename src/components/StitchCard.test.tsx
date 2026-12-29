import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { stitches } from "../data/stitches";
import StitchCard from "./StitchCard";

const granny = stitches[1];

function cardOf(radio: HTMLElement) {
  return radio.closest("label")?.querySelector("figure");
}

describe("StitchCard", () => {
  it("shows the Unselected variant when not selected", () => {
    render(
      <StitchCard stitch={granny} state="Unselected" onSelect={vi.fn()} />,
    );
    const radio = screen.getByRole("radio", { name: "Granny" });
    expect(radio).not.toBeChecked();
    expect(cardOf(radio)).toHaveAttribute("data-state", "Unselected");
    expect(cardOf(radio)).toHaveClass("bg-cream", "border-pink");
  });

  it("shows the Selected variant when selected", () => {
    render(<StitchCard stitch={granny} state="Selected" onSelect={vi.fn()} />);
    const radio = screen.getByRole("radio", { name: "Granny" });
    expect(radio).toBeChecked();
    expect(cardOf(radio)).toHaveAttribute("data-state", "Selected");
    expect(cardOf(radio)).toHaveClass("bg-pink", "border-light-green");
  });

  it("reports its id when an unselected card is clicked", () => {
    const onSelect = vi.fn();
    render(
      <StitchCard stitch={granny} state="Unselected" onSelect={onSelect} />,
    );
    fireEvent.click(screen.getByRole("img", { name: "Granny" }));
    expect(onSelect).toHaveBeenCalledOnce();
    expect(onSelect).toHaveBeenCalledWith("granny");
  });

  it("does nothing when the selected card is clicked again", () => {
    const onSelect = vi.fn();
    render(<StitchCard stitch={granny} state="Selected" onSelect={onSelect} />);
    fireEvent.click(screen.getByRole("radio", { name: "Granny" }));
    expect(onSelect).not.toHaveBeenCalled();
    expect(screen.getByRole("radio", { name: "Granny" })).toBeChecked();
  });

  it("hides the visible caption from screen readers but keeps the alt text", () => {
    render(
      <StitchCard stitch={granny} state="Unselected" onSelect={vi.fn()} />,
    );
    expect(
      screen.getByText("Granny", { selector: "figcaption" }),
    ).toHaveAttribute("aria-hidden", "true");
    expect(screen.getByRole("img", { name: "Granny" })).toBeInTheDocument();
  });

  it("shows a box with the stitch name when the photo fails to load", () => {
    const onSelect = vi.fn();
    render(
      <StitchCard stitch={granny} state="Unselected" onSelect={onSelect} />,
    );
    fireEvent.error(screen.getByRole("img", { name: "Granny" }));

    const fallback = screen.getByRole("img", { name: "Granny" });
    expect(fallback.tagName).toBe("DIV");
    expect(fallback).toHaveTextContent("Granny");

    // The card can still be selected.
    fireEvent.click(fallback);
    expect(onSelect).toHaveBeenCalledWith("granny");
  });
});
