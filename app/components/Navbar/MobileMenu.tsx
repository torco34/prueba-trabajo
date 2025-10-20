"use client";
import { navLinks } from "@/app/data/dataNavbar";
import type { MobileMenuProps } from "./Navbar.types";
import { NavbarLink } from "./NavbarLink";

export const MobileMenu: React.FC<MobileMenuProps> = ({ isOpen, onClose }) => {
  return (
    <div
      className={`fixed inset-0 z-50 md:hidden transition-all duration-300 ${
        isOpen ? "pointer-events-auto" : "pointer-events-none"
      }`}
      role="dialog"
      aria-modal="true"
      aria-hidden={!isOpen}
    >
      {/* Fondo semitransparente */}
      <div
        className={`absolute inset-0 bg-black/40 transition-opacity duration-200 ${
          isOpen ? "opacity-100" : "opacity-0"
        }`}
        onClick={onClose}
      />

      {/* Menú deslizante */}
      <div
        className={`absolute right-4 top-4 bg-white rounded-lg shadow-lg w-64 p-4 transition-all duration-300 ease-out ${
          isOpen
            ? "opacity-100 translate-y-0 scale-100"
            : "opacity-0 -translate-y-2 scale-95"
        }`}
      >
        <div className="flex justify-between items-center mb-3">
          <span className="text-red-900 font-semibold">Menú</span>
          <button
            aria-label="Cerrar menú"
            onClick={onClose}
            className="p-2 rounded-md hover:bg-gray-100"
          >
            <span className="block w-4 h-0.5 bg-gray-600 rotate-45 translate-y-0.5"></span>
            <span className="block w-4 h-0.5 bg-gray-600 -rotate-45 -translate-y-0.5"></span>
          </button>
        </div>

        <nav className="flex flex-col space-y-3">
          {navLinks.map((link) => (
            <NavbarLink
              key={link.href}
              href={link.href}
              label={link.label}
              className={
                link.className ? `${link.className} text-center` : "text-center"
              }
              onClick={onClose}
            />
          ))}
        </nav>
      </div>
    </div>
  );
};
