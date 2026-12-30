import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { patterns } from "../data/patterns";
import PatternGrid from "./PatternGrid";

function renderGrid(selectedId = "solid", colorCount = 2) {
  const onSelect = vi.fn();
  render(
    <PatternGrid
      selectedId={selectedId}
      colorCount={colorCount}
      onSelect={onSelect}
    />,
  );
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

  it("disables Striped and Border, but not Solid, with 1 color", () => {
    const { cards } = renderGrid("solid", 1);
    expect(cards.map((card) => card.getAttribute("data-state"))).toEqual([
      "Selected",
      "Disabled",
      "Disabled",
    ]);
    expect(screen.getByRole("radio", { name: "Solid" })).toBeEnabled();
    expect(screen.getByRole("radio", { name: "Striped" })).toBeDisabled();
    expect(screen.getByRole("radio", { name: "Border" })).toBeDisabled();
  });

  it.each(["Striped", "Border"])(
    "does nothing when %s is clicked while disabled",
    (name) => {
      const { onSelect } = renderGrid("solid", 1);
      fireEvent.click(screen.getByText(name));
      // .click() follows the browser's rules for disabled controls. fireEvent
      // would skip them.
      screen.getByRole("radio", { name }).click();
      expect(onSelect).not.toHaveBeenCalled();
    },
  );

  it("draws disabled graphics in gray, and enabled ones in green and pink", () => {
    // Every color used inside a card's graphic. Named without "bg-", so Tailwind
    // doesn't add unused styles for this file.
    const colorsOf = (card: HTMLElement | undefined) =>
      new Set(
        card?.firstElementChild?.innerHTML.match(
          /light-green|pink|disabled-main|disabled-accent/g,
        ),
      );
    const gray = new Set(["disabled-main", "disabled-accent"]);
    const color = new Set(["light-green", "pink"]);

    const oneColor = renderGrid("solid", 1).cards;
    expect(colorsOf(oneColor[0])).toEqual(new Set(["light-green"]));
    expect(colorsOf(oneColor[1])).toEqual(gray);
    expect(colorsOf(oneColor[2])).toEqual(gray);
    cleanup();

    const twoColors = renderGrid("solid", 2).cards;
    expect(colorsOf(twoColors[1])).toEqual(color);
    expect(colorsOf(twoColors[2])).toEqual(color);
  });
});
