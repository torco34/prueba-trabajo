import { Dispatch, SetStateAction } from "react";

export interface NavbarLinkProps {
  href: string;
  label: string;
  onClick?: () => void;
  className?: string;
}

// TYPESCRIPT MOBILE
// export interface NavbarMobileProps {
//   open: boolean;
//   onClose: () => void;
//   links: NavbarLinkProps[];
// }
// export interface NavbarHeaderProps {
//   onClose: () => void;
// }
// export interface NavbarMobileLinksProps {
//   links: NavbarLinkProps[];
//   onClose: () => void;
// }
export interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}
export interface MobileMenuButtonProps {
  menuOpen: boolean;
  setMenuOpen: Dispatch<SetStateAction<boolean>>;
}
