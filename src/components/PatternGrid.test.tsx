import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { patterns } from "../data/patterns";
import PatternGrid from "./PatternGrid";

function renderCards() {
  render(<PatternGrid />);
  const section = screen.getByRole("region", { name: "Pattern" });
  return within(section).getAllByRole("figure");
}

describe("PatternGrid", () => {
  it("shows the Pattern heading", () => {
    render(<PatternGrid />);
    expect(
      screen.getByRole("heading", { level: 2, name: "Pattern" }),
    ).toBeInTheDocument();
  });

  it("shows Solid, Striped and Border in order", () => {
    expect(renderCards().map((card) => card.textContent)).toEqual([
      "Solid",
      "Striped",
      "Border",
    ]);
  });

  it("shows each pattern's own graphic with its label below", () => {
    renderCards().forEach((card, index) => {
      expect(card.firstElementChild).toHaveAttribute(
        "data-graphic",
        patterns[index]?.graphic,
      );
      expect(card.lastElementChild).toHaveTextContent(
        patterns[index]?.name ?? "",
      );
    });
  });

  it("starts every pattern as Unselected", () => {
    for (const card of renderCards()) {
      expect(card).toHaveAttribute("data-state", "Unselected");
    }
  });
});
