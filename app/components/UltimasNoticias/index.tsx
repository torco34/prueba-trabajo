// // components/UltimasNoticias.tsx
// "use client";
// import { JSX, useRef } from "react";

// import Image from "next/image";
// interface NoticiaProps {
//   id: number;
//   fecha: string;
//   titulo: string;
//   descripcion: string;
//   imagenSrc: string; // URL de la imagen de la tarjeta
//   altText: string;
// }

// const noticias: NoticiaProps[] = [
//   {
//     id: 1,
//     fecha: "9 de diciembre de 2024",
//     titulo:
//       "Fiduprevisora impulsa la conversación sobre innovación abierta, sosten...",
//     descripcion:
//       "Fiduprevisora lideró el conversatorio 'Innovación abierta hacia la competencia transparente', un espacio clave pensado para analizar los retos y oportunidades que los modelos de Open Finance...",
//     imagenSrc: "/images/noticia1.jpg", // Asegúrate de tener esta imagen en tu carpeta public/images
//     altText: "Planta creciendo en monedas",
//   },
//   {
//     id: 2,
//     fecha: "9 de diciembre de 2024",
//     titulo:
//       "Fiduprevisora anuncia nuevos productos de inversión con criterios AS...",
//     descripcion:
//       "Como parte de la Audiencia Pública de Rendición de Cuentas adelantada por la entidad, se entregaron los resultados de la...",
//     imagenSrc: "/images/noticia2.jpg", // Asegúrate de tener esta imagen en tu carpeta public/images
//     altText: "Hombre tecleando en un teclado con un candado",
//   },
//   {
//     id: 3,
//     fecha: "15 de noviembre de 2024",
//     titulo: "Otra Noticia Importante de Fiduprevisora",
//     descripcion:
//       "Una descripción breve de la tercera noticia, explicando sus puntos clave y su relevancia para los inversores y el público general.",
//     imagenSrc: "/images/noticia3.jpg", // Asegúrate de tener esta imagen en tu carpeta public/images
//     altText: "Noticia de ejemplo",
//   },
// ];

// export default function UltimasNoticias(): JSX.Element {
//   const scrollContainerRef = useRef<HTMLDivElement>(null);

//   const scrollLeft = () => {
//     if (scrollContainerRef.current) {
//       scrollContainerRef.current.scrollBy({ left: -320, behavior: "smooth" }); // Ajusta el valor del desplazamiento si es necesario
//     }
//   };

//   const scrollRight = () => {
//     if (scrollContainerRef.current) {
//       scrollContainerRef.current.scrollBy({ left: 320, behavior: "smooth" }); // Ajusta el valor del desplazamiento si es necesario
//     }
//   };

//   return (
//     <section className="bg-white py-16 px-4 sm:px-6 lg:px-8">
//       <div className="max-w-7xl mx-auto">
//         <div className="flex justify-between items-center mb-10">
//           <h2
//             className="text-4xl font-bold text-gray-800"
//             style={{ color: "#5C2D7B" }}
//           >
//             Últimas noticias
//           </h2>
//           <button
//             className="flex items-center bg-purple-700 text-white px-6 py-3 rounded-full hover:bg-purple-800 transition-colors"
//             style={{ backgroundColor: "#5C2D7B" }}
//           >
//             Ver todas
//             <svg
//               xmlns="http://www.w3.org/2000/svg"
//               className="h-5 w-5 ml-2"
//               fill="none"
//               viewBox="0 0 24 24"
//               stroke="currentColor"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth={2}
//                 d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3"
//               />
//             </svg>
//           </button>
//         </div>

//         <div className="relative">
//           <div
//             ref={scrollContainerRef}
//             className="flex overflow-x-auto space-x-6 scrollbar-hide pb-4" // 'scrollbar-hide' para ocultar la barra de desplazamiento
//             style={{ scrollSnapType: "x mandatory" }}
//           >
//             {noticias.map((noticia) => (
//               <div
//                 key={noticia.id}
//                 className="min-w-[300px] sm:min-w-[380px] bg-white rounded-lg shadow-xl p-6 flex flex-col justify-between"
//                 style={{ scrollSnapAlign: "start" }}
//               >
//                 <div className="flex-shrink-0">
//                   <div className="relative w-full h-48 rounded-lg overflow-hidden mb-4">
//                     <Image
//                       src={noticia.imagenSrc}
//                       alt={noticia.altText}
//                       layout="fill"
//                       objectFit="cover"
//                     />
//                   </div>
//                   <p className="text-sm text-gray-500 mb-2">{noticia.fecha}</p>
//                   <h3 className="text-xl font-semibold text-gray-900 mb-3 line-clamp-2">
//                     {noticia.titulo}
//                   </h3>
//                   <p className="text-gray-700 text-base line-clamp-3">
//                     {noticia.descripcion}
//                   </p>
//                 </div>
//                 <button
//                   className="mt-6 text-purple-700 font-semibold flex items-center hover:underline"
//                   style={{ color: "#5C2D7B" }}
//                 >
//                   Ver más
//                   <svg
//                     xmlns="http://www.w3.org/2000/svg"
//                     className="h-4 w-4 ml-1"
//                     fill="none"
//                     viewBox="0 0 24 24"
//                     stroke="currentColor"
//                   >
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       strokeWidth={2}
//                       d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3"
//                     />
//                   </svg>
//                 </button>
//               </div>
//             ))}
//           </div>

//           {/* Botones de navegación para el carrusel */}
//           <button
//             onClick={scrollLeft}
//             className="absolute top-1/2 -left-4 transform -translate-y-1/2 bg-white rounded-full p-2 shadow-md hover:bg-gray-100 focus:outline-none hidden md:block"
//           >
//             <svg
//               xmlns="http://www.w3.org/2000/svg"
//               className="h-6 w-6 text-gray-700"
//               fill="none"
//               viewBox="0 0 24 24"
//               stroke="currentColor"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth={2}
//                 d="M15.75 19.5L8.25 12l7.5-7.5"
//               />
//             </svg>
//           </button>
//           <button
//             onClick={scrollRight}
//             className="absolute top-1/2 -right-4 transform -translate-y-1/2 bg-white rounded-full p-2 shadow-md hover:bg-gray-100 focus:outline-none hidden md:block"
//           >
//             <svg
//               xmlns="http://www.w3.org/2000/svg"
//               className="h-6 w-6 text-gray-700"
//               fill="none"
//               viewBox="0 0 24 24"
//               stroke="currentColor"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth={2}
//                 d="M8.25 4.5l7.5 7.5-7.5 7.5"
//               />
//             </svg>
//           </button>
//         </div>
//       </div>
//     </section>
//   );
// }
