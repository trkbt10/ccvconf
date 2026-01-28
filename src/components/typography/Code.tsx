import type { ElementType, ReactNode } from "react";
import styles from "./typography.module.css";

type CodeSize = "xs" | "sm" | "base";
type CodeVariant = "inline" | "block";

type CodeProps = {
  children: ReactNode;
  size?: CodeSize;
  variant?: CodeVariant;
  as?: ElementType;
  className?: string;
};

export function Code({ children, size = "sm", variant = "inline", as, className }: CodeProps): ReactNode {
  const Tag = as ?? (variant === "block" ? "pre" : "code");

  const classNames = [styles.code, styles[`code-${size}`], styles[`code-${variant}`], className ?? ""]
    .filter(Boolean)
    .join(" ");

  return <Tag className={classNames}>{children}</Tag>;
}
