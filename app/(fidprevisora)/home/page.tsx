import AboutSection from "@/app/components/About";
import StatsSection from "@/app/components/About/AboutBise";
import FondosInversion from "@/app/components/Fondos/index";
import InvestmentSimulator from "@/app/components/FormSimulator";
import Hero from "@/app/components/hero";
import NegociosFiduciarios from "@/app/components/Negoccio";
import ServiciosDestacados from "@/app/components/Servicio";
import TramitesServicios from "@/app/components/Tramite";
import Youtube from "@/app/components/Youtube";
import customImage from "@/public/img/about1.png";

// import UltimasNoticias from "@/app/components/UltimasNoticias";
const HomePage = () => {
  return (
    <>
      <Hero />

      <InvestmentSimulator />
      <br />
      <FondosInversion />
      <AboutSection image={customImage} />
      <StatsSection />
      <TramitesServicios />
      <ServiciosDestacados />
      <NegociosFiduciarios />
      {/* <UltimasNoticias /> */}
      <Youtube />
    </>
  );
};

export default HomePage;
