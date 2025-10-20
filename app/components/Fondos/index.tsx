"use client";

import { dataFondos } from "@/app/data/dataFondo";
import CardFondo from "../ui/CardFondo";

export default function FondosInversion() {
  return (
    <section className="bg-white py-16 px-6 md:px-12">
      <div className="max-w-5xl mx-auto text-center mb-12 px-4">
        <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-6xl font-bold text-gray-900 leading-tight">
          Fondos de inversión que se acomodan a tu necesidad
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 min-w-[40%] min-h-[50vh] mx-auto">
        {dataFondos.map((fondo, index) => (
          <CardFondo
            key={index}
            titulo={fondo.titulo}
            descripcion={fondo.descripcion}
            onClick={() => console.log("Click en", fondo.titulo)}
          />
        ))}
      </div>
    </section>
  );
}
