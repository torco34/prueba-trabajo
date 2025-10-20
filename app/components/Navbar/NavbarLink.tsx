import Link from "next/link";

import { NavbarLinkProps } from "./Navbar.types";

export const NavbarLink = ({
  href,
  label,
  onClick,
  className,
}: NavbarLinkProps) => (
  <Link
    href={href}
    className={className || "text-gray-700 text-lg hover:text-red-900"}
    onClick={onClick}
  >
    {label}
  </Link>
);
