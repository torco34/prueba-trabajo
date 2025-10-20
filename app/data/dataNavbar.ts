// data/navLinks.ts
import { NavbarLinkProps } from "@/app/types/dataType/link"; // Aquí "@/types" apunta a types/index.ts

export const navLinks: NavbarLinkProps[] = [
  { href: "/", label: "Inicio" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/fondos", label: "Fondos" },
  { href: "/educacion-financiera", label: "Educacion financiera" },
  { href: "/participa", label: "Participa" },
  { href: "/prensa", label: "Prensa" },
  { href: "/transparencia", label: "Transparencia" },
  { href: "/institucional", label: "Institucional" },
  { href: "/servicio-al-cliente", label: "Servicio al cliente" },
];
