"use client";

import grupoBicentenario from "@/public/img/img7.png"; // 🖼️ Reemplaza con tu imagen
import Image, { StaticImageData } from "next/image";
import { JSX } from "react";

interface StatItem {
  value: string;
  label: string;
  highlight: string;
  image?: StaticImageData;
}

const stats: StatItem[] = [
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
    value: "",
    label: "Somos parte del",
    highlight: "Grupo Bicentenario",
    image: grupoBicentenario,
  },
];

export default function StatsSection(): JSX.Element {
  return (
    <section className="relative w-full  from-white via-white to-[#f8edf0] py-24 px-8 md:px-24 overflow-hidden">
      {/* Círculo decorativo naranja */}
      <div className="absolute -top-12 left-20 w-44 h-44 bg-[#F58220] rounded-full z-0" />

      {/* Línea decorativa */}
      <div className="absolute top-[7rem] left-[10%] w-[80%] h-[65%] border-l-2 border-b-2 border-gray-300 rounded-bl-[40px] pointer-events-none" />

      {/* Contenido */}
      <div className="relative z-10 flex flex-col md:flex-row justify-between items-center text-center gap-12 md:gap-8">
        {stats.map((item, index) => (
          <div
            key={index}
            className="flex flex-col mt-5 items-center justify-center text-gray-800 w-full md:w-1/4"
          >
            {item.value ? (
              <h3 className="text-7xl sm:text-8xl md:text-8xl font-bold mb-4">
                {item.value}
              </h3>
            ) : (
              item.image && (
                <Image
                  src={item.image}
                  alt={item.highlight}
                  width={100}
                  height={100}
                  className="mb-4"
                />
              )
            )}
            <p className="text-gray-700 text-lg sm:text-xl md:text-2xl leading-snug">
              {item.label}{" "}
              <span className="block md:block mt-2 w-max mx-auto text-white bg-[#7A1E3A] px-4 py-2 rounded-full font-semibold text-base sm:text-lg md:text-xl">
                {item.highlight}
              </span>
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
