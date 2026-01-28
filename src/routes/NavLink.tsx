/**
 * View Transition 対応の NavLink
 */

import { Link, type LinkProps } from "react-router";

type NavLinkProps = Omit<LinkProps, "viewTransition"> & {
  children: React.ReactNode;
};

/**
 * View Transition を自動的に有効にする Link コンポーネント
 */
export function NavLink({ children, ...props }: NavLinkProps) {
  return (
    <Link viewTransition {...props}>
      {children}
    </Link>
  );
}
