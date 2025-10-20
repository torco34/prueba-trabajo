import HeroSteps from "@/app/components/hero/HeroSteps";
import ImageGrid from "@/app/components/hero/ImagesGrid";
import HeroTexto from "./HeroTexto";

export default function Hero() {
  return (
    <div className="min-h-screen bg-[#EDEFF3] flex flex-col md:flex-row gap-8 !pt-0 p-4 md:p-8">
      {/* Caja de texto */}
      <div className="flex-1 flex flex-col justify-center items-start text-left md:items-center md:text-center">
        <HeroTexto />

        {/* HeroSteps: se esconde en móviles */}
        <div className="mt-6 w-full max-w-md hidden md:block">
          <HeroSteps steps={3} />
        </div>
      </div>

      {/* Grid de imágenes */}
      <div className="flex-1 w-full mt-8 md:mt-0">
        <ImageGrid />
      </div>
    </div>
  );
}
