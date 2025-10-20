// components/CanalYoutube.tsx
"use client";

import Image from "next/image";
import React from "react";

// Interfaz para la estructura de cada video
interface VideoProps {
  id: number;
  titulo: string;
  thumbnailSrc: string; // Ruta a la imagen de la miniatura (en public/)
  youtubeUrl: string; // URL completa del video en YouTube
  altText: string;
  isMain: boolean; // Indica si es el video grande o uno de los pequeños
}

// Datos de ejemplo para los videos
const videos: VideoProps[] = [
  {
    id: 1,
    titulo: "Avances de obras del colegio publico bachillerato del cesar",
    thumbnailSrc: "/images/video_colegio.jpg", // ¡Asegúrate de tener esta imagen!
    youtubeUrl: "https://www.youtube.com/watch?v=VIDEO_ID_1", // Reemplazar con ID real
    altText: "Ingenieros revisando planos en una obra de construcción",
    isMain: true,
  },
  {
    id: 2,
    titulo: "Video institucional fiduprevisora 2024",
    thumbnailSrc: "/images/video_institucional.jpg", // ¡Asegúrate de tener esta imagen!
    youtubeUrl: "https://www.youtube.com/watch?v=VIDEO_ID_2", // Reemplazar con ID real
    altText: "Grupo de personas en una reunión de negocios",
    isMain: false,
  },
  {
    id: 3,
    titulo: "Entrega de obra de biblioteca municipal de Pamplona",
    thumbnailSrc: "/images/video_biblioteca.jpg", // ¡Asegúrate de tener esta imagen!
    youtubeUrl: "https://www.youtube.com/watch?v=VIDEO_ID_3", // Reemplazar con ID real
    altText: "Corte de cinta en la inauguración de una biblioteca",
    isMain: false,
  },
];

// Componente individual de la tarjeta de video
const VideoCard: React.FC<{ video: VideoProps }> = ({ video }) => {
  const sizeClass = video.isMain
    ? "h-[450px] w-full lg:h-[450px]"
    : "h-48 w-full";
  const titleClass = video.isMain
    ? "text-lg font-semibold mt-4"
    : "text-base mt-2";
  const wrapperClass = video.isMain ? "lg:col-span-2" : "col-span-1";

  return (
    <div className={`flex flex-col ${wrapperClass}`}>
      <div
        className={`relative ${sizeClass} rounded-2xl overflow-hidden shadow-xl cursor-pointer`}
        onClick={() => window.open(video.youtubeUrl, "_blank")}
      >
        {/* Miniatura de la imagen */}
        <Image
          src={video.thumbnailSrc}
          alt={video.altText}
          layout="fill"
          objectFit="cover"
        />

        {/* Icono de Play de YouTube centrado */}
        <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-20 hover:bg-opacity-10 transition-all">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="red"
            className="w-20 h-20 sm:w-24 sm:h-24"
          >
            <path d="M7.75 4.045c-.201.196-.325.46-.325.755v14.4c0 .295.124.559.325.755l11.05-7.2a.965.965 0 000-1.51l-11.05-7.2z" />
          </svg>
        </div>
      </div>

      <p
        className={titleClass}
        style={{
          borderLeft: video.isMain ? "4px solid #F18A31" : "4px solid #F18A31",
          paddingLeft: "10px",
        }}
      >
        {video.titulo}
      </p>
    </div>
  );
};

const CanalYoutube: React.FC = () => {
  const mainVideo = videos.find((v) => v.isMain);
  const sideVideos = videos.filter((v) => !v.isMain);

  return (
    <section className="bg-white py-16 px-4 sm:px-6 lg:px-8 overflow-hidden relative">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold mb-10" style={{ color: "#5C2D7B" }}>
          Nuestro canal de Youtube
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Columna Principal (Video Grande) */}
          {mainVideo && (
            <div className="lg:col-span-2">
              <VideoCard video={mainVideo} />
            </div>
          )}

          {/* Columna Secundaria (Videos Pequeños) */}
          <div className="flex flex-col space-y-8 lg:space-y-4">
            {sideVideos.map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CanalYoutube;
