import GrupoBicentenario from "@/app/components/About/AboutBise"; // componente React
import { StatItem } from "@/app/types/dataType/about";

export const statsData: StatItem[] = [
  {
    value: "+39",
    label: "Años de",
    highlight: "experiencia",
  },
  {
    value: "+$5b",
    label: "Activos administrados",
    highlight: "en fondos",
  },
  {
    value: "#1",
    label: "Sector negocios",
    highlight: "fiduciarios",
  },
  {
    label: "Somos parte del",
    highlight: "Grupo Bicentenario",
    image: GrupoBicentenario, // sin <>
  },
];

import about1 from "@/public/img/about1.png";
import { StaticImageData } from "next/image";

export interface AboutSectionProps {
  image?: StaticImageData;
  title: string;
  highlight: string;
  description1: string;
  description2: string;
  buttonLabel: string;
  onButtonClick?: () => void;
}

export const aboutSectionsData: AboutSectionProps[] = [
  {
    image: about1,
    title: "Conoce más sobre",
    highlight: "nosotros",
    description1:
      "Fiduprevisora es tu aliada en la gestión de confianza. Somos una fiduciaria con amplia experiencia en el manejo de recursos, comprometida con ofrecer soluciones innovadoras, seguras y personalizadas.",
    description2:
      "Trabajamos cada día para cuidar tus proyectos, generar valor y contribuir al desarrollo de nuestro país.",
    buttonLabel: "Conocer más",
  },
  {
    image: about1, // otra imagen si quieres
    title: "Nuestro compromiso con",
    highlight: "la seguridad",
    description1:
      "Garantizamos la protección de los activos de nuestros clientes con procesos seguros y confiables.",
    description2:
      "Nuestro equipo trabaja día a día para mantener la transparencia y la confianza en cada proyecto.",
    buttonLabel: "Ver más",
  },
];
