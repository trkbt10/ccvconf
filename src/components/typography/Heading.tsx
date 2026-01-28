import type { ElementType, ReactNode } from "react";
import styles from "./typography.module.css";

type HeadingSize = "xs" | "sm" | "base" | "md" | "lg" | "xl" | "2xl" | "3xl";
type HeadingWeight = "normal" | "medium" | "semibold" | "bold" | "extrabold";
type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;

type HeadingProps = {
  children: ReactNode;
  size?: HeadingSize;
  weight?: HeadingWeight;
  level?: HeadingLevel;
  as?: ElementType;
  className?: string;
  truncate?: boolean;
};

const defaultLevelToSize: Record<HeadingLevel, HeadingSize> = {
  1: "3xl",
  2: "2xl",
  3: "xl",
  4: "lg",
  5: "md",
  6: "sm",
};

export function Heading({
  children,
  size,
  weight = "semibold",
  level = 2,
  as,
  className,
  truncate = false,
}: HeadingProps): ReactNode {
  const Tag = as ?? (`h${level}` as ElementType);
  const resolvedSize = size ?? defaultLevelToSize[level];

  const classNames = [
    styles.heading,
    styles[`heading-${resolvedSize}`],
    styles[`weight-${weight}`],
    truncate ? styles.truncate : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return <Tag className={classNames}>{children}</Tag>;
}
