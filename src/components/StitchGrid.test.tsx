import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { stitches } from "../data/stitches";
import StitchGrid from "./StitchGrid";

describe("StitchGrid", () => {
  it("shows the Stitch choice heading", () => {
    render(<StitchGrid />);
    expect(
      screen.getByRole("heading", { level: 2, name: "Stitch choice" }),
    ).toBeInTheDocument();
  });

  it("shows one card per stitch", () => {
    render(<StitchGrid />);
    expect(screen.getAllByRole("listitem")).toHaveLength(stitches.length);
  });

  it.each(stitches)(
    "$name card shows its photo with matching alt text and its name below",
    (stitch) => {
      render(<StitchGrid />);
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
});
