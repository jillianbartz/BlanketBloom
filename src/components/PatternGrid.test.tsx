import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { patterns } from "../data/patterns";
import PatternGrid from "./PatternGrid";

function renderGrid(selectedId = "solid") {
  const onSelect = vi.fn();
  render(<PatternGrid selectedId={selectedId} onSelect={onSelect} />);
  const group = screen.getByRole("radiogroup", { name: "Pattern" });
  return { onSelect, cards: within(group).getAllByRole("figure") };
}

describe("PatternGrid", () => {
  it("shows the Pattern heading", () => {
    renderGrid();
    expect(
      screen.getByRole("heading", { level: 2, name: "Pattern" }),
    ).toBeInTheDocument();
  });

  it("shows Solid, Striped and Border in order", () => {
    const { cards } = renderGrid();
    expect(cards.map((card) => card.textContent)).toEqual([
      "Solid",
      "Striped",
      "Border",
    ]);
  });

  it("shows each pattern's own graphic with its label below", () => {
    renderGrid().cards.forEach((card, index) => {
      expect(card.firstElementChild).toHaveAttribute(
        "data-graphic",
        patterns[index]?.graphic,
      );
      expect(card.lastElementChild).toHaveTextContent(
        patterns[index]?.name ?? "",
      );
    });
  });

  it.each(patterns)("marks only $name as Selected", ({ id }) => {
    const { cards } = renderGrid(id);
    expect(cards.map((card) => card.getAttribute("data-state"))).toEqual(
      patterns.map((pattern) =>
        pattern.id === id ? "Selected" : "Unselected",
      ),
    );
  });

  it("passes the clicked pattern's id to onSelect", () => {
    const { onSelect } = renderGrid();
    fireEvent.click(screen.getByRole("radio", { name: "Border" }));
    expect(onSelect).toHaveBeenCalledExactlyOnceWith("border");
  });

  it("does nothing when the selected pattern is clicked again", () => {
    const { onSelect } = renderGrid("striped");
    fireEvent.click(screen.getByRole("radio", { name: "Striped" }));
    expect(onSelect).not.toHaveBeenCalled();
  });
});
