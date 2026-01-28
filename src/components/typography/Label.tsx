import type { ReactNode } from "react";
import styles from "./typography.module.css";

type LabelSize = "xs" | "sm" | "base";
type LabelWeight = "normal" | "medium" | "semibold";

type LabelProps = {
  children: ReactNode;
  size?: LabelSize;
  weight?: LabelWeight;
  htmlFor?: string;
  className?: string;
};

export function Label({ children, size = "sm", weight = "medium", htmlFor, className }: LabelProps): ReactNode {
  const classNames = [styles.label, styles[`label-${size}`], styles[`weight-${weight}`], className ?? ""]
    .filter(Boolean)
    .join(" ");

  return (
    <label className={classNames} htmlFor={htmlFor}>
      {children}
    </label>
  );
}
