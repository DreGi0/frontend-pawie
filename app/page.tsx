import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Problema from "./components/Problema";
import Usuarios from "./components/Usuarios";
import ComoFunciona from "./components/ComoFunciona";
import Perripuntos from "./components/Perripuntos";
import ImpactoComunidad from "./components/ImpactoComunidad";
import FooterCTA from "./components/FooterCTA";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Problema />
      <Usuarios />
      <ComoFunciona />
      <Perripuntos />
      <ImpactoComunidad />
      <FooterCTA />
    </main>
  );
}
