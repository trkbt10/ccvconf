import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { TitleBar } from "./TitleBar";

describe("TitleBar", () => {
  it("renders title", () => {
    render(<TitleBar title="Test Title" />);

    expect(screen.getByText("Test Title")).toBeInTheDocument();
  });

  it("renders actions when provided", () => {
    render(<TitleBar title="Test" actions={<button type="button">Action Button</button>} />);

    expect(screen.getByText("Action Button")).toBeInTheDocument();
  });

  it("renders traffic lights", () => {
    const { container } = render(<TitleBar title="Test" />);

    const lights = container.querySelectorAll('[class*="light"]');
    expect(lights.length).toBeGreaterThanOrEqual(3);
  });
});
