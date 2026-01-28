import type { ElementType, ReactNode } from "react";
import styles from "./typography.module.css";

type TextSize = "xs" | "sm" | "base" | "md";
type TextWeight = "thin" | "normal" | "medium" | "semibold" | "bold";
type TextColor = "primary" | "secondary" | "tertiary" | "muted";

type TextProps = {
  children: ReactNode;
  size?: TextSize;
  weight?: TextWeight;
  color?: TextColor;
  as?: ElementType;
  className?: string;
  truncate?: boolean;
};

export function Text({
  children,
  size = "base",
  weight = "normal",
  color = "primary",
  as: Tag = "p",
  className,
  truncate = false,
}: TextProps): ReactNode {
  const classNames = [
    styles.text,
    styles[`text-${size}`],
    styles[`text-${color}`],
    styles[`weight-${weight}`],
    truncate ? styles.truncate : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return <Tag className={classNames}>{children}</Tag>;
}
