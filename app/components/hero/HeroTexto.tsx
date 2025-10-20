// components/HeroText.js
"use client";
import { ArrowRight } from "lucide-react";

import ButtonPrimary from "../ui/ButtonPrimary";

export default function HeroText() {
  return (
    <div className="flex-1 rounded-2xl p-6 md:p-10 flex flex-col justify-center text-start">
      {/* Título */}
      <div className="w-full mx-auto">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[80px] font-[500] leading-[1.1] font-serif mb-6 text-gray-900">
          Pequeñas inversiones,
          <br />
          grandes ganancias
        </h1>
      </div>

      {/* Texto y botón */}
      <div className="w-full">
        <p className="mb-6 text-md sm:text-lg md:text-[22px] text-gray-600">
          Estás a un paso de cumplir con tus metas
        </p>
        <ButtonPrimary
          icon={<ArrowRight className="w-6 h-6 md:w-8 md:h-8" />}
          onClick={() => console.log("clic")}
          className="w-max !text-lg block"
        >
          Comienza a invertir
        </ButtonPrimary>
      </div>
    </div>
  );
}
