import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Header from "./Header";

describe("Header", () => {
  it("shows the title as the page heading", () => {
    render(<Header />);
    expect(
      screen.getByRole("heading", { level: 1, name: "Blanket Bloom" }),
    ).toBeInTheDocument();
  });

  it("shows the tagline", () => {
    render(<Header />);
    expect(
      screen.getByText("Where your next crochet project blooms"),
    ).toBeInTheDocument();
  });

  it("shows two decorative flower illustrations hidden from screen readers", () => {
    const { container } = render(<Header />);
    const flowers = container.querySelectorAll("img");
    expect(flowers).toHaveLength(2);
    flowers.forEach((flower) => {
      expect(flower).toHaveAttribute("alt", "");
      expect(flower).toHaveAttribute("aria-hidden", "true");
    });
    expect(screen.queryAllByRole("img")).toHaveLength(0);
  });
});
