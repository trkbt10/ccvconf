/**
 * ブロック要素文字をSVGに変換するコンポーネント
 * 各文字のどの部分が塗られているかを解析してパスを生成
 */

import type { ReactNode } from "react";

type BlockArtToSvgProps = {
  art: readonly string[];
  cellWidth?: number;
  cellHeight?: number;
  fill?: string;
  background?: string;
  borderRadius?: number;
  children?: ReactNode; // defs等を渡す用
  asFragment?: boolean; // trueの場合、svgラッパーなしでrect群のみ返す
};

// 各ブロック要素文字の塗り領域を定義（0,0が左上、1,1が右下）
// [x, y, width, height] の配列
type Rect = [number, number, number, number];

const BLOCK_SHAPES: Record<string, Rect[]> = {
  "█": [[0, 0, 1, 1]], // 全塗り
  "▌": [[0, 0, 0.5, 1]], // 左半分
  "▐": [[0.5, 0, 0.5, 1]], // 右半分
  "▀": [[0, 0, 1, 0.5]], // 上半分
  "▄": [[0, 0.5, 1, 0.5]], // 下半分
  "▛": [
    [0, 0, 1, 0.5],
    [0, 0.5, 0.5, 0.5],
  ], // 左上3/4
  "▜": [
    [0, 0, 1, 0.5],
    [0.5, 0.5, 0.5, 0.5],
  ], // 右上3/4
  "▙": [
    [0, 0, 0.5, 0.5],
    [0, 0.5, 1, 0.5],
  ], // 左下3/4
  "▟": [
    [0.5, 0, 0.5, 0.5],
    [0, 0.5, 1, 0.5],
  ], // 右下3/4
  "▘": [[0, 0, 0.5, 0.5]], // 左上1/4
  "▝": [[0.5, 0, 0.5, 0.5]], // 右上1/4
  "▖": [[0, 0.5, 0.5, 0.5]], // 左下1/4
  "▗": [[0.5, 0.5, 0.5, 0.5]], // 右下1/4
  "▚": [
    [0, 0, 0.5, 0.5],
    [0.5, 0.5, 0.5, 0.5],
  ], // 対角（左上+右下）
  "▞": [
    [0.5, 0, 0.5, 0.5],
    [0, 0.5, 0.5, 0.5],
  ], // 対角（右上+左下）
};

function buildSvgRects(
  art: readonly string[],
  cellWidth: number,
  cellHeight: number
): Array<{ x: number; y: number; width: number; height: number }> {
  const rects: Array<{ x: number; y: number; width: number; height: number }> = [];

  art.forEach((line, row) => {
    Array.from(line).forEach((char, col) => {
      const shapes = BLOCK_SHAPES[char];
      if (shapes) {
        shapes.forEach(([rx, ry, rw, rh]) => {
          rects.push({
            x: col * cellWidth + rx * cellWidth,
            y: row * cellHeight + ry * cellHeight,
            width: rw * cellWidth,
            height: rh * cellHeight,
          });
        });
      }
    });
  });

  return rects;
}

function calculateDimensions(art: readonly string[], cellWidth: number, cellHeight: number) {
  const rows = art.length;
  const cols = Math.max(...art.map((line) => Array.from(line).length));
  return {
    width: cols * cellWidth,
    height: rows * cellHeight,
  };
}

export function BlockArtToSvg({
  art,
  cellWidth = 4,
  cellHeight = 8,
  fill = "white",
  background,
  borderRadius = 0,
  children,
  asFragment = false,
}: BlockArtToSvgProps) {
  const rects = buildSvgRects(art, cellWidth, cellHeight);
  const { width, height } = calculateDimensions(art, cellWidth, cellHeight);

  const rectElements = rects.map((rect, i) => (
    <rect key={i} x={rect.x} y={rect.y} width={rect.width} height={rect.height} fill={fill} />
  ));

  if (asFragment) {
    return <>{rectElements}</>;
  }

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} fill="none">
      {children}
      {background && <rect width={width} height={height} rx={borderRadius} fill={background} />}
      {rectElements}
    </svg>
  );
}
