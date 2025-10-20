"use client";
import type { MobileMenuButtonProps } from "./Navbar.types";

export const MobileMenuButton: React.FC<MobileMenuButtonProps> = ({
  menuOpen,
  setMenuOpen,
}) => {
  return (
    <div className="flex md:hidden">
      <button
        type="button"
        aria-label="Abrir menú"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(!menuOpen)}
        className="p-2 rounded-md border border-red-200 bg-vino hover:bg-red-700"
      >
        <div className="flex flex-col space-y-1">
          <span className="block w-5 h-0.5 bg-gray-100"></span>
          <span className="block w-5 h-0.5 "></span>
          <span className="block w-5 h-0.5 bg-gray-100"></span>
        </div>
      </button>
    </div>
  );
};
