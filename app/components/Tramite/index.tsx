"use client";

import Image from "next/image";
import { JSX, useState } from "react";

interface AccordionItem {
  id: string;
  title: string;
  icon: JSX.Element;
  content: string;
}

export default function TramitesServicios(): JSX.Element {
  const [open, setOpen] = useState<string | null>(null);

  const toggle = (id: string): void => {
    setOpen(open === id ? null : id);
  };

  const accordionItems: AccordionItem[] = [
    {
      id: "centros",
      title: "Centros de atención",
      content:
        "Encuentra todos nuestros centros de atención, horarios y contacto para recibir asistencia personalizada.",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="#8B1E44"
          className="w-6 h-6 sm:w-8 sm:h-8"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M6.75 4.5v15m10.5-15v15M3 9h18m-18 6h18"
          />
        </svg>
      ),
    },
    {
      id: "tramites",
      title: "Trámites FOMAG",
      content:
        "Accede a la información de tus trámites FOMAG, realiza consultas y sigue el estado de tus solicitudes fácilmente.",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="#8B1E44"
          className="w-6 h-6 sm:w-8 sm:h-8"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 6v6h4.5m-9 3.75h9m-9-3h3.75M12 3a9 9 0 110 18 9 9 0 010-18z"
          />
        </svg>
      ),
    },
  ];

  return (
    <section className="bg-[#F7F6F9] text-gray-900 py-14 sm:py-16 font-sans">
      {/* Encabezado */}
      <div className="text-center mb-10 sm:mb-12 px-4 md:px-0">
        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold leading-tight">
          Trámites y <span className="text-[#8B1E44]">servicios</span>
        </h2>
      </div>

      {/* Sección principal */}
      <div className="max-w-[95%] md:max-w-[90%] mx-auto bg-white rounded-3xl shadow-md overflow-hidden flex flex-col lg:flex-row items-stretch">
        {/* Texto e ícono */}
        <div className="flex-1 p-6 sm:p-10 lg:p-12 flex flex-col justify-center gap-6 text-center lg:text-left">
          <div className="text-[#8B1E44] flex justify-center lg:justify-start">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="w-12 h-12 sm:w-14 sm:h-14"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 12.75L11.25 15 15 9.75m2.25-5.25h-10.5A2.25 2.25 0 004.5 6.75v10.5A2.25 2.25 0 006.75 19.5h10.5A2.25 2.25 0 0019.5 17.25V6.75A2.25 2.25 0 0017.25 4.5z"
              />
            </svg>
          </div>
          <h3 className="text-2xl sm:text-3xl font-semibold mb-2">
            Consulta de radicados
          </h3>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
            Accede fácilmente al estado de tus solicitudes. Verifica la
            información actualizada de tus radicados de manera rápida y
            sencilla.
          </p>

          <div className="flex justify-center lg:justify-start">
            <button className="bg-[#8B1E44] text-white px-6 sm:px-8 py-2 sm:py-3 rounded-full w-fit hover:bg-[#6c1635] transition flex items-center gap-2 text-sm sm:text-base">
              Conocer más →
            </button>
          </div>
        </div>

        {/* Imagen */}
        <div className="flex-1 w-full h-64 sm:h-80 lg:h-[450px] relative">
          <Image
            src="/img/img4.png"
            alt="Consulta de radicados"
            fill
            className="object-cover rounded-t-3xl lg:rounded-l-3xl"
          />
        </div>
      </div>

      {/* Acordeones */}
      <div className="max-w-[95%] md:max-w-[90%] mx-auto mt-8 bg-white rounded-3xl overflow-hidden">
        {accordionItems.map((item) => (
          <div key={item.id} className="border-b">
            <div
              onClick={() => toggle(item.id)}
              className="flex justify-between items-center p-4 sm:p-6 cursor-pointer hover:bg-gray-50 transition"
            >
              <div className="flex items-center gap-3 sm:gap-4">
                {item.icon}
                <h4 className="text-base sm:text-xl font-semibold">
                  {item.title}
                </h4>
              </div>

              {/* Botón redondo + / - */}
              <div className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center rounded-full bg-gray-900 text-white font-bold text-lg sm:text-xl">
                {open === item.id ? "−" : "+"}
              </div>
            </div>

            {open === item.id && (
              <div className="px-4 sm:px-8 md:px-16 py-4 text-gray-600 text-sm sm:text-base bg-gray-50">
                {item.content}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
