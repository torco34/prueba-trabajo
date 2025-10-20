"use client";

import about1 from "@/public/img/about1.png";
import { ArrowRight } from "lucide-react";
import Image, { StaticImageData } from "next/image";
import { JSX } from "react";
import ButtonPrimary from "../ui/ButtonPrimary";

interface AboutSectionProps {
  image?: StaticImageData;
  title?: string;
  highlight?: string;
  description1?: string;
  description2?: string;
  buttonLabel?: string;
}

export default function AboutSection({
  image = about1,
  title = "Conoce más sobre",
  highlight = "nosotros",
  description1 = "Fiduprevisora es tu aliada en la gestión de confianza. Somos una fiduciaria con amplia experiencia en el manejo de recursos, comprometida con ofrecer soluciones innovadoras, seguras y personalizadas.",
  description2 = "Trabajamos cada día para cuidar tus proyectos, generar valor y contribuir al desarrollo de nuestro país.",
  buttonLabel = "Conocer más",
}: AboutSectionProps): JSX.Element {
  return (
    <section className="flex flex-col md:flex-row items-center justify-between max-w-9xl mx-auto px-6 md:px-12 py-16 bg-gradient-to-r from-white via-white to-[#fbeff2] rounded-[40px]">
      {/* Imagen */}
      <div className="relative w-full md:w-1/2 mb-10 md:mb-0">
        <div className="overflow-hidden rounded-[30px] shadow-md">
          <Image
            src={image}
            alt="Equipo de trabajo en reunión"
            className="w-full h-auto object-cover"
            priority
          />
        </div>
      </div>

      {/* Texto */}
      <div className=" relative w-full md:w-1/2 mx-2.5 md:pl-12">
        <div className="mx-7 max-w-[600px] w-full">
          <h2 className="text-5xl sm:text-6xl md:text-7xl lg:text-7xl font-semibold leading-tight text-gray-900 mb-6">
            {title}{" "}
            <span className="text-[#7A1E3A] font-semibold">{highlight}</span>
          </h2>
        </div>

        <p className="text-gray-600  mx-8 text-2xl leading-relaxed mb-4">
          {description1}
        </p>
        <p className="text-gray-700 mx-7 text-2xl leading-relaxed mb-8">
          {description2}
        </p>
        <div className="w-[38%] mx-8">
          <ButtonPrimary
            icon={<ArrowRight className="w-6 h-6 md:w-4 md:h-8" />}
            onClick={() => console.log("clic")}
          >
            {buttonLabel}
          </ButtonPrimary>
        </div>
      </div>
    </section>
  );
}
