export interface Servicio {
  id: number;
  titulo: string; // Texto principal
  highlight?: string; // Parte resaltada
  imagen: string; // Ruta de la imagen
  link: string; // URL del enlace
}

export const servicios: Servicio[] = [
  {
    id: 1,
    titulo: "Espacio transaccional para",
    highlight: "inversionistas FIC",
    imagen: "/img/img6.png",
    link: "#",
  },
  {
    id: 2,
    titulo: "Construyamos juntos el futuro que queremos",
    highlight: "Construyamos",
    imagen: "/img/img5.png",
    link: "#",
  },
];
