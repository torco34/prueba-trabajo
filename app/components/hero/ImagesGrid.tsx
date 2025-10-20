"use client";
import Image from "next/image";

export default function ImageGrid() {
  return (
    <section className="w-full max-w-7xl mx-auto px-4 md:px-6">
      {/* Contenedor del grid */}
      <div className="grid grid-cols-2 grid-rows-6 gap-5 h-[700px] md:h-[750px]">
        {/* Imagen 1 — grande (izquierda, ocupa 4 filas) */}
        <div className="relative col-span-1 row-span-4 rounded-b-2xl overflow-hidden">
          <Image
            src="/img/img.png"
            alt="Imagen grande principal"
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Imagen 2 — arriba derecha */}
        <div className="relative col-span-1 row-span-3 rounded-b-2xl overflow-hidden">
          <Image
            src="/img/img1.png"
            alt="Imagen 2"
            fill
            className="object-cover"
          />
        </div>

        {/* Imagen 3 — al medio derecha */}
        <div className="relative col-span-1 row-span-3 rounded-2xl overflow-hidden">
          <Image
            src="/img/img2.png"
            alt="Imagen 3"
            fill
            className="object-cover"
          />
        </div>

        {/* Imagen 4 — abajo derecha */}
        <div className="relative col-span-1 row-span-7 rounded-2xl overflow-hidden">
          <Image
            src="/img/img3.png"
            alt="Imagen 4"
            fill
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
