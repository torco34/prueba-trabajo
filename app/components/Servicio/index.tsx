"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";

export default function ServiciosDestacados() {
  const servicios = [
    {
      id: 1,
      titulo: (
        <>
          Espacio transaccional para{" "}
          <span className="text-vino font-semibold">inversionistas FIC</span>
        </>
      ),
      imagen: "/img/img5.png",
      link: "#",
    },
    {
      id: 2,
      titulo: (
        <>
          <span className="text-vino font-semibold">Construyamos</span> juntos
          el futuro que queremos
        </>
      ),
      imagen: "/img/img6.png",
      link: "#",
    },
  ];

  return (
    <section className="bg-[#F7F7F7] py-20 font-sans">
      <div className="max-w-[90%] h-[50vh] mx-auto px-8 grid md:grid-cols-2 gap-8">
        {servicios.map((servicio) => (
          <div
            key={servicio.id}
            className="relative rounded-3xl overflow-hidden shadow-sm hover:shadow-lg transition group h-[450px]"
          >
            {/* Imagen que ocupa toda la tarjeta */}
            <Image
              src={servicio.imagen}
              alt="Imagen del servicio"
              fill
              className="object-cover"
            />

            {/* Tarjeta flotante */}
            <div className="absolute bottom-5 left-1/2 -translate-x-1/2 w-[calc(100%-10px)] bg-white rounded-3xl p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6 shadow-lg">
              <h3 className="text-4xl font-semibold text-gray-900 max-w-md leading-snug">
                {servicio.titulo}
              </h3>

              <a
                href={servicio.link}
                className="flex items-center justify-center border-2 border-[#8B1E44] text-[#8B1E44] hover:bg-[#8B1E44] hover:text-white px-8 py-3 rounded-full transition text-lg font-medium"
              >
                Conocer más <ArrowRight className="ml-2 w-5 h-5" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
