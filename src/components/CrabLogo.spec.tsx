import { describe, it, expect } from "vitest";
import { render } from "@testing-library/react";
import { CrabLogo } from "./CrabLogo.tsx";

describe("CrabLogo", () => {
  it("SVGをレンダリングする", () => {
    const { container } = render(<CrabLogo />);
    const svg = container.querySelector("svg");

    expect(svg).not.toBeNull();
  });

  it("蟹のブロック要素文字からrectが生成される", () => {
    const { container } = render(<CrabLogo />);
    const rects = container.querySelectorAll("rect");

    // 背景 + 蟹の形状のrect
    expect(rects.length).toBeGreaterThan(1);
  });

  it("gradientが定義される", () => {
    const { container } = render(<CrabLogo />);
    const gradient = container.querySelector("#crab-gradient");

    expect(gradient).not.toBeNull();
  });

  it("sizeを指定するとSVGのサイズが変わる", () => {
    const { container: small } = render(<CrabLogo size={16} />);
    const { container: large } = render(<CrabLogo size={64} />);

    const smallSvg = small.querySelector("svg");
    const largeSvg = large.querySelector("svg");

    const smallWidth = Number(smallSvg?.getAttribute("width"));
    const largeWidth = Number(largeSvg?.getAttribute("width"));

    expect(largeWidth).toBeGreaterThan(smallWidth);
  });
});
