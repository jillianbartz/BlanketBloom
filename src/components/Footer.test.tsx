import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Footer from "./Footer";

describe("Footer", () => {
  it("shows the sign-off", () => {
    render(<Footer />);
    expect(screen.getByRole("contentinfo")).toHaveTextContent(
      "Made with ♡ by Jillian Bartz",
    );
  });
});
