/**
 * クロードカラーの可愛い蟹ロゴ
 */

import { BlockArtToSvg } from "./BlockArtToSvg.tsx";

// 蟹のブロック要素文字アート（Claude Codeロゴ）
const CRAB_ART = [" ▐▛███▜▌ ", "▝▜█████▛▘", "  ▘▘ ▝▝  "] as const;

type CrabLogoProps = {
  size?: number;
};

export function CrabLogo({ size = 32 }: CrabLogoProps) {
  // アートの幅・高さを計算（ブロック要素文字は縦長、幅:高さ ≈ 1:2）
  const cols = Math.max(...CRAB_ART.map((line) => Array.from(line).length));
  const rows = CRAB_ART.length;
  const aspectRatio = 2; // 文字の縦横比（高さ/幅）

  // 蟹アートの論理サイズ
  const artWidth = cols;
  const artHeight = rows * aspectRatio;

  // 正方形に収まるようにスケールを計算
  const scale = size / Math.max(artWidth, artHeight);
  const cellWidth = scale;
  const cellHeight = scale * aspectRatio;

  // 中央配置用のオフセット
  const renderedWidth = cols * cellWidth;
  const renderedHeight = rows * cellHeight;
  const offsetX = (size - renderedWidth) / 2;
  const offsetY = (size - renderedHeight) / 2;

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} fill="none">
      <defs>
        <linearGradient id="crab-gradient" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#d97706" />
          <stop offset="1" stopColor="#ea580c" />
        </linearGradient>
      </defs>
      <g transform={`translate(${offsetX}, ${offsetY})`}>
        <BlockArtToSvg
          art={CRAB_ART}
          cellWidth={cellWidth}
          cellHeight={cellHeight}
          fill="url(#crab-gradient)"
          asFragment
        />
      </g>
    </svg>
  );
}
