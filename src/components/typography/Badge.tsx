import type { ReactNode } from "react";
import styles from "./typography.module.css";

type BadgeSize = "xs" | "sm";
type BadgeVariant = "default" | "accent" | "muted";
type BadgeWeight = "normal" | "medium" | "semibold";

type BadgeProps = {
  children: ReactNode;
  size?: BadgeSize;
  variant?: BadgeVariant;
  weight?: BadgeWeight;
  className?: string;
};

export function Badge({
  children,
  size = "xs",
  variant = "default",
  weight = "medium",
  className,
}: BadgeProps): ReactNode {
  const classNames = [
    styles.badge,
    styles[`badge-${size}`],
    styles[`badge-${variant}`],
    styles[`weight-${weight}`],
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return <span className={classNames}>{children}</span>;
}
