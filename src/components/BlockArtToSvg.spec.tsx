import { describe, it, expect } from "vitest";
import { render } from "@testing-library/react";
import { BlockArtToSvg } from "./BlockArtToSvg.tsx";

function getRect(container: HTMLElement, index: number): SVGRectElement {
  const rects = container.querySelectorAll("rect");
  const rect = rects[index];
  if (!rect) {
    throw new Error(`rect[${index}] not found`);
  }
  return rect;
}

describe("BlockArtToSvg", () => {
  describe("ブロック要素文字のSVG変換", () => {
    it("全塗り(█)は1x1のrectになる", () => {
      const { container } = render(<BlockArtToSvg art={["█"]} cellWidth={10} cellHeight={10} />);
      const rects = container.querySelectorAll("rect");

      expect(rects).toHaveLength(1);
      expect(getRect(container, 0).getAttribute("x")).toBe("0");
      expect(getRect(container, 0).getAttribute("y")).toBe("0");
      expect(getRect(container, 0).getAttribute("width")).toBe("10");
      expect(getRect(container, 0).getAttribute("height")).toBe("10");
    });

    it("左半分(▌)は左側0.5幅のrectになる", () => {
      const { container } = render(<BlockArtToSvg art={["▌"]} cellWidth={10} cellHeight={10} />);
      const rects = container.querySelectorAll("rect");

      expect(rects).toHaveLength(1);
      expect(getRect(container, 0).getAttribute("x")).toBe("0");
      expect(getRect(container, 0).getAttribute("width")).toBe("5");
    });

    it("右半分(▐)は右側0.5幅のrectになる", () => {
      const { container } = render(<BlockArtToSvg art={["▐"]} cellWidth={10} cellHeight={10} />);
      const rects = container.querySelectorAll("rect");

      expect(rects).toHaveLength(1);
      expect(getRect(container, 0).getAttribute("x")).toBe("5");
      expect(getRect(container, 0).getAttribute("width")).toBe("5");
    });

    it("上半分(▀)は上側0.5高さのrectになる", () => {
      const { container } = render(<BlockArtToSvg art={["▀"]} cellWidth={10} cellHeight={10} />);
      const rects = container.querySelectorAll("rect");

      expect(rects).toHaveLength(1);
      expect(getRect(container, 0).getAttribute("y")).toBe("0");
      expect(getRect(container, 0).getAttribute("height")).toBe("5");
    });

    it("下半分(▄)は下側0.5高さのrectになる", () => {
      const { container } = render(<BlockArtToSvg art={["▄"]} cellWidth={10} cellHeight={10} />);
      const rects = container.querySelectorAll("rect");

      expect(rects).toHaveLength(1);
      expect(getRect(container, 0).getAttribute("y")).toBe("5");
      expect(getRect(container, 0).getAttribute("height")).toBe("5");
    });

    it("左上3/4(▛)は2つのrectになる", () => {
      const { container } = render(<BlockArtToSvg art={["▛"]} cellWidth={10} cellHeight={10} />);
      const rects = container.querySelectorAll("rect");

      expect(rects).toHaveLength(2);
      // 上段全体
      expect(getRect(container, 0).getAttribute("x")).toBe("0");
      expect(getRect(container, 0).getAttribute("y")).toBe("0");
      expect(getRect(container, 0).getAttribute("width")).toBe("10");
      expect(getRect(container, 0).getAttribute("height")).toBe("5");
      // 左下
      expect(getRect(container, 1).getAttribute("x")).toBe("0");
      expect(getRect(container, 1).getAttribute("y")).toBe("5");
      expect(getRect(container, 1).getAttribute("width")).toBe("5");
      expect(getRect(container, 1).getAttribute("height")).toBe("5");
    });

    it("1/4ブロック(▘▝▖▗)は対応する角にrectを配置", () => {
      // 左上
      const tl = render(<BlockArtToSvg art={["▘"]} cellWidth={10} cellHeight={10} />);
      const tlRect = tl.container.querySelector("rect");
      expect(tlRect?.getAttribute("x")).toBe("0");
      expect(tlRect?.getAttribute("y")).toBe("0");

      // 右上
      const tr = render(<BlockArtToSvg art={["▝"]} cellWidth={10} cellHeight={10} />);
      const trRect = tr.container.querySelector("rect");
      expect(trRect?.getAttribute("x")).toBe("5");
      expect(trRect?.getAttribute("y")).toBe("0");

      // 左下
      const bl = render(<BlockArtToSvg art={["▖"]} cellWidth={10} cellHeight={10} />);
      const blRect = bl.container.querySelector("rect");
      expect(blRect?.getAttribute("x")).toBe("0");
      expect(blRect?.getAttribute("y")).toBe("5");

      // 右下
      const br = render(<BlockArtToSvg art={["▗"]} cellWidth={10} cellHeight={10} />);
      const brRect = br.container.querySelector("rect");
      expect(brRect?.getAttribute("x")).toBe("5");
      expect(brRect?.getAttribute("y")).toBe("5");
    });

    it("空白文字はrectを生成しない", () => {
      const { container } = render(<BlockArtToSvg art={[" "]} cellWidth={10} cellHeight={10} />);
      const rects = container.querySelectorAll("rect");

      expect(rects).toHaveLength(0);
    });

    it("未定義の文字はrectを生成しない", () => {
      const { container } = render(<BlockArtToSvg art={["A"]} cellWidth={10} cellHeight={10} />);
      const rects = container.querySelectorAll("rect");

      expect(rects).toHaveLength(0);
    });
  });

  describe("複数行・複数列", () => {
    it("2x2のアートで各セルの位置が正しい", () => {
      const { container } = render(<BlockArtToSvg art={["██", "██"]} cellWidth={10} cellHeight={10} />);
      const rects = container.querySelectorAll("rect");

      expect(rects).toHaveLength(4);
      // (0,0)
      expect(getRect(container, 0).getAttribute("x")).toBe("0");
      expect(getRect(container, 0).getAttribute("y")).toBe("0");
      // (1,0)
      expect(getRect(container, 1).getAttribute("x")).toBe("10");
      expect(getRect(container, 1).getAttribute("y")).toBe("0");
      // (0,1)
      expect(getRect(container, 2).getAttribute("x")).toBe("0");
      expect(getRect(container, 2).getAttribute("y")).toBe("10");
      // (1,1)
      expect(getRect(container, 3).getAttribute("x")).toBe("10");
      expect(getRect(container, 3).getAttribute("y")).toBe("10");
    });

    it("cellWidthとcellHeightで異なるアスペクト比をサポート", () => {
      const { container } = render(<BlockArtToSvg art={["█"]} cellWidth={10} cellHeight={20} />);
      const rect = getRect(container, 0);

      expect(rect.getAttribute("width")).toBe("10");
      expect(rect.getAttribute("height")).toBe("20");
    });
  });

  describe("SVGのサイズ", () => {
    it("viewBoxがcellWidth/cellHeightに基づいて計算される", () => {
      const { container } = render(<BlockArtToSvg art={["███", "███"]} cellWidth={10} cellHeight={20} />);
      const svg = container.querySelector("svg");

      expect(svg?.getAttribute("width")).toBe("30");
      expect(svg?.getAttribute("height")).toBe("40");
      expect(svg?.getAttribute("viewBox")).toBe("0 0 30 40");
    });
  });

  describe("背景", () => {
    it("backgroundを指定すると背景rectが追加される", () => {
      const { container } = render(
        <BlockArtToSvg art={["█"]} cellWidth={10} cellHeight={10} background="#ff0000" borderRadius={5} />
      );
      const rects = container.querySelectorAll("rect");

      expect(rects).toHaveLength(2);
      // 背景
      expect(getRect(container, 0).getAttribute("fill")).toBe("#ff0000");
      expect(getRect(container, 0).getAttribute("rx")).toBe("5");
    });
  });

  describe("children", () => {
    it("childrenがSVG内に描画される", () => {
      const { container } = render(
        <BlockArtToSvg art={["█"]} cellWidth={10} cellHeight={10}>
          <defs>
            <linearGradient id="test-gradient" />
          </defs>
        </BlockArtToSvg>
      );

      const gradient = container.querySelector("#test-gradient");
      expect(gradient).not.toBeNull();
    });
  });
});
