"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";
import { JSX, useState } from "react";

interface Negocio {
  id: number;
  nombre: string;
  logo: string;
}

export default function NegociosFiduciarios(): JSX.Element {
  const negocios: Negocio[] = [
    { id: 1, nombre: "FOMAG", logo: "/img/ne1.png" },
    { id: 2, nombre: "UNGRD", logo: "/img/ne2.png" },
    {
      id: 3,
      nombre: "Consorcio Fondo de Atención en Salud PPL",
      logo: "/img/ne3.png",
    },
    { id: 4, nombre: "Fondo Colombia en Paz - FCP", logo: "/img/ne4.png" },
  ];

  const [index, setIndex] = useState(0);

  const handlePrev = (): void => {
    setIndex((prev) => (prev === 0 ? negocios.length - 1 : prev - 1));
  };

  const handleNext = (): void => {
    setIndex((prev) => (prev === negocios.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="py-16 bg-white font-sans text-gray-900">
      {/* Título */}
      <div className="text-center mb-10 px-4">
        <h2 className="text-3xl sm:text-4xl font-bold">Negocios fiduciarios</h2>
      </div>

      {/* Carrusel */}
      <div className="relative max-w-7xl mx-auto flex items-center justify-center gap-4 px-4 sm:px-6">
        {/* Botón izquierdo */}
        <button
          onClick={handlePrev}
          className="w-10 h-10 sm:w-12 sm:h-12 border border-gray-400 rounded-full flex items-center justify-center hover:bg-gray-100 transition"
          aria-label="Anterior"
        >
          <ArrowLeft />
        </button>

        {/* Logos */}
        <div className="flex gap-4 sm:gap-6 overflow-hidden">
          {Array.from({ length: 3 }).map((_:any, i) => {
            const currentIndex = (index + i) % negocios.length;
            const negocio = negocios[currentIndex];
            return (
              <div
                key={negocio.id}
                className="bg-[#F5F6FA] rounded-2xl flex items-center justify-center shadow-sm hover:shadow-md transition w-40 h-24 sm:w-60 sm:h-36 md:w-72 md:h-40"
              >
                <Image
                  src={negocio.logo || "/img/img1.png"}
                  alt={negocio.nombre}
                  width={200}
                  height={100}
                  className="object-contain max-h-20"
                />
              </div>
            );
          })}
        </div>

        {/* Botón derecho */}
        <button
          onClick={handleNext}
          className="w-10 h-10 sm:w-12 sm:h-12 border border-gray-400 rounded-full flex items-center justify-center hover:bg-gray-100 transition"
          aria-label="Siguiente"
        >
          <ArrowRight />
        </button>
      </div>

      {/* Botón “Conocer más” */}
      <div className="flex justify-center mt-10 sm:mt-12">
        <button className="bg-[#8B1E44] text-white px-8 sm:px-10 py-3 sm:py-4 rounded-full text-base sm:text-lg hover:bg-[#6C1635] transition flex items-center gap-2">
          Conocer más →
        </button>
      </div>
    </section>
  );
}
