"use client";

import { ArrowRight } from "lucide-react";

interface CardFondoProps {
  titulo: string;
  descripcion: string;
  onClick?: () => void;
  buttonText?: string;
}

export default function CardFondo({
  titulo,
  descripcion,
  onClick,
  buttonText = "Conoce más",
}: CardFondoProps) {
  return (
    <div className="group bg-[#F8F8FA] rounded-3xl shadow-2xl p-12 flex flex-col justify-between text-left transition-all duration-300 hover:-translate-y-2 hover:shadow-3xl hover:bg-vino relative overflow-hidden">
      <div>
        <h3 className="text-3xl font-semibold mb-4 text-gray-700 duration-300 group-hover:text-white">
          {titulo}
        </h3>
      </div>
      <div>
        <p className="text-lg text-gray-600 leading-relaxed transition-colors duration-300 group-hover:text-gray-200">
          {descripcion}
        </p>
      </div>
      <button
        onClick={onClick}
        className="mt-8 inline-flex items-center justify-center border border-[#7A1E3A] text-[#7A1E3A] rounded-full px-8 py-4 text-lg font-medium transition-all duration-300 group-hover:bg-white group-hover:text-vino"
      >
        {buttonText} <ArrowRight className="w-5 h-5 ml-3" />
      </button>
    </div>
  );
}
