/* eslint-disable @next/next/no-img-element */
"use client";
import { navLinks } from "@/app/data/dataNavbar";
import { useMenu } from "../hooks/useMenu";
// import Gov from "./Gov";
import { IconChevronDown } from "@tabler/icons-react";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";
import { MobileMenuButton } from "./MobileMenuButton";
import { NavbarLink } from "./NavbarLink";

const Navbar = () => {
  const { menuOpen: isMenuOpen, toggleMenu, closeMenu } = useMenu();

  const [datos, setDatos] = useState<any>([]);

  useEffect(() => {
    const datosFor = [];
    for (let i = 0; i < 13; i++) {
      datosFor.push("/img/datos-financieros.png");
    }
    setDatos(datosFor);
  }, []);

  console.log(datos);

  return (
    <>
      {/* 🔹 Esta barra se oculta en móviles y solo aparece en pantallas medianas o grandes */}
      <div className="hidden md:flex bg-[#F3F4F7] gap-4 overflow-clip">
        {datos.map((key: any, index: number) => (
          <img
            key={index}
            src="/img/datos-financieros.png"
            className="border-r border-[#ccc] px-5"
            alt="datos financieros"
          />
        ))}
      </div>

      {/* 🔹 Esta sección se mantiene visible en todas las pantallas */}
      <div className="hidden md:flex w-full ">
        {/* Logo gov — también puedes ocultarlo en móvil si quieres */}
        <div className="hidden md:flex bg-[#2C5EC1] max-w-[250px] w-full items-center justify-center">
          <img src="/img/gov.png" alt="gov" />
        </div>

        {/* Parte derecha — visible siempre */}
        <div className="bg-[#881D43] w-full flex items-center justify-end gap-2 p-2 text-white text-sm md:text-base">
          <p className="pe-2 border-r border-[#ccc]">Vincúlate en línea</p>
          <div className="flex items-center gap-2">
            Soy cliente
            <IconChevronDown stroke={2} />
          </div>
        </div>
      </div>

      <nav className="sticky top-0 left-0 right-0 z-50 bg-white shadow-sm py-4 px-6">
        {/* <Gov /> */}
        <div className="mx-auto flex justify-around items-center container">
          {/* Logo */}
          <div className="flex items-center flex-shrink-0">
            <Logo />
          </div>

          {/* Desktop: enlaces */}
          <div className="hidden md:flex items-center space-x-7">
            {navLinks.map((link) => (
              <NavbarLink
                key={link.href}
                href={link.href}
                label={link.label}
                className={link.className}
              />
            ))}
          </div>

          {/* Mobile: botón menú */}
          <MobileMenuButton menuOpen={isMenuOpen} setMenuOpen={toggleMenu} />
        </div>

        {/* Mobile Menu Overlay */}
        <MobileMenu isOpen={isMenuOpen} onClose={closeMenu} />
      </nav>
    </>
  );
};

export default Navbar;
