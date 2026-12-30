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

  it("shows the stitch, color and pattern sections in order", () => {
    render(<App />);
    const headings = screen.getAllByRole("heading", { level: 2 });
    expect(headings.map((heading) => heading.textContent)).toEqual([
      "Stitch choice",
      "Color palette",
      "Pattern",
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

  it.each([
    ["color-2 is selected", /Color 2/],
    ["color-1 is selected", /Color 1/],
  ])("deletes only color-2 when %s", (_, selectedBox) => {
    render(<App />);
    typeHex("#B05A7A");
    fireEvent.click(screen.getByRole("radio", { name: /Color 2/ }));
    typeHex("#8F572F");
    fireEvent.click(screen.getByRole("radio", { name: selectedBox }));

    fireEvent.click(screen.getByRole("button", { name: "Delete Color 2" }));
    expect(colorNames()).toEqual(["Color 1: #B05A7A", "Color 2: empty"]);
    expect(screen.queryByRole("button")).not.toBeInTheDocument();

    const firstColor = screen.getByRole("radio", { name: /Color 1/ });
    expect(firstColor).toBeChecked();
    expect(firstColor).toHaveFocus();
    expect(screen.getByRole("textbox", { name: "HEX" })).toHaveValue("#B05A7A");
  });

  it("lets color-2 be filled again after deleting", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("radio", { name: /Color 2/ }));
    typeHex("#8F572F");
    fireEvent.click(screen.getByRole("button", { name: "Delete Color 2" }));

    fireEvent.click(screen.getByRole("radio", { name: /Color 2/ }));
    expect(screen.getByRole("textbox", { name: "HEX" })).toHaveValue("#FFFFFF");
    typeHex("#445566");
    expect(colorNames()).toEqual(["Color 1: #527553", "Color 2: #445566"]);
  });

  it("keeps the pattern graphics the same when the palette changes", () => {
    render(<App />);
    const patternHtml = () =>
      screen.getByRole("region", { name: "Pattern" }).innerHTML;
    const before = patternHtml();
    typeHex("#B05A7A");
    fireEvent.click(screen.getByRole("radio", { name: /Color 2/ }));
    typeHex("#8F572F");
    expect(patternHtml()).toBe(before);
  });
});
