import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import App from "./App";
import { stitches } from "./data/stitches";

function selectedNames() {
  return stitches
    .filter(
      (stitch) =>
        (screen.getByRole("radio", { name: stitch.name }) as HTMLInputElement)
          .checked,
    )
    .map((stitch) => stitch.name);
}

function colorNames() {
  return screen
    .getAllByRole("radio", { name: /^Color/ })
    .map((radio) => radio.ariaLabel);
}

function typeHex(value: string) {
  fireEvent.change(screen.getByRole("textbox", { name: "HEX" }), {
    target: { value },
  });
}

describe("App", () => {
  it("renders the header, main area and footer in order", () => {
    render(<App />);
    const header = screen.getByRole("banner");
    const main = screen.getByRole("main");
    const footer = screen.getByRole("contentinfo");

    expect(
      header.compareDocumentPosition(main) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    expect(
      main.compareDocumentPosition(footer) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
  });

  it("starts with Half Double selected, in the Selected style", () => {
    render(<App />);
    expect(selectedNames()).toEqual(["Half Double"]);
    const card = screen
      .getByRole("radio", { name: "Half Double" })
      .closest("label")
      ?.querySelector("figure");
    expect(card).toHaveAttribute("data-state", "Selected");
  });

  it("selects one stitch at a time and never deselects", () => {
    render(<App />);

    // Clicking the photo selects the card.
    fireEvent.click(screen.getByRole("img", { name: "Granny" }));
    expect(selectedNames()).toEqual(["Granny"]);

    fireEvent.click(screen.getByRole("radio", { name: "Moss" }));
    expect(selectedNames()).toEqual(["Moss"]);

    // Re-clicking the selected stitch changes nothing.
    fireEvent.click(screen.getByRole("radio", { name: "Moss" }));
    expect(selectedNames()).toEqual(["Moss"]);
  });

  it("resets to Half Double on a fresh load (page refresh)", () => {
    const { unmount } = render(<App />);
    fireEvent.click(screen.getByRole("radio", { name: "Alpine" }));
    expect(selectedNames()).toEqual(["Alpine"]);

    unmount();
    render(<App />);
    expect(selectedNames()).toEqual(["Half Double"]);
  });

  it("shows the default color palette below the stitch choice", () => {
    render(<App />);
    const headings = screen.getAllByRole("heading", { level: 2 });
    expect(headings.map((heading) => heading.textContent)).toEqual([
      "Stitch choice",
      "Color palette",
    ]);
    expect(colorNames()).toEqual(["Color 1: #527553", "Color 2: empty"]);
  });

  it("edits each color separately and resets both on a fresh load", () => {
    const { unmount } = render(<App />);
    typeHex("#B05A7A");
    expect(colorNames()).toEqual(["Color 1: #B05A7A", "Color 2: empty"]);

    fireEvent.click(screen.getByRole("radio", { name: /Color 2/ }));
    typeHex("#8F572F");
    expect(colorNames()).toEqual(["Color 1: #B05A7A", "Color 2: #8F572F"]);

    // An incomplete code changes nothing.
    typeHex("#ABC");
    expect(colorNames()).toEqual(["Color 1: #B05A7A", "Color 2: #8F572F"]);

    // Choosing colors leaves the stitch alone.
    expect(selectedNames()).toEqual(["Half Double"]);

    unmount();
    render(<App />);
    expect(colorNames()).toEqual(["Color 1: #527553", "Color 2: empty"]);
    expect(screen.getByRole("radio", { name: /Color 1/ })).toBeChecked();
  });
});
