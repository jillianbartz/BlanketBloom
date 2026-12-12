import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { stitches } from "../data/stitches";
import StitchGrid from "./StitchGrid";

function renderGrid(selectedId: string | null = null, onSelect = vi.fn()) {
  render(<StitchGrid selectedId={selectedId} onSelect={onSelect} />);
  return onSelect;
}

describe("StitchGrid", () => {
  it("shows the Stitch choice heading", () => {
    renderGrid();
    expect(
      screen.getByRole("heading", { level: 2, name: "Stitch choice" }),
    ).toBeInTheDocument();
  });

  it("groups the stitches as one choice named by the heading", () => {
    renderGrid();
    const group = screen.getByRole("radiogroup", { name: "Stitch choice" });
    expect(within(group).getAllByRole("radio")).toHaveLength(stitches.length);
  });

  it.each(stitches)(
    "$name card shows its photo with matching alt text and its name below",
    (stitch) => {
      renderGrid();
      const photo = screen.getByRole("img", { name: stitch.name });
      const card = photo.closest("figure");
      expect(card).not.toBeNull();
      expect(
        within(card as HTMLElement).getByText(stitch.name, {
          selector: "figcaption",
        }),
      ).toBeInTheDocument();
      // The name sits under the photo.
      expect(card?.firstElementChild).toBe(photo);
    },
  );

  it("marks only the selected stitch as Selected", () => {
    renderGrid("moss");
    for (const stitch of stitches) {
      const radio = screen.getByRole("radio", { name: stitch.name });
      const isMoss = stitch.id === "moss";
      if (isMoss) expect(radio).toBeChecked();
      else expect(radio).not.toBeChecked();
      expect(radio.closest("label")?.querySelector("figure")).toHaveAttribute(
        "data-state",
        isMoss ? "Selected" : "Unselected",
      );
    }
  });

  it("passes the clicked stitch's id to onSelect", () => {
    const onSelect = renderGrid();
    fireEvent.click(screen.getByRole("radio", { name: "Waffle" }));
    expect(onSelect).toHaveBeenCalledWith("waffle");
  });
});
