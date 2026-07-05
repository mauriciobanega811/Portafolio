import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Menu from "@/components/Menu";
import Reservas from "@/components/Reservas";
import Especialidad from "@/components/Especialidad";
import Nosotros from "@/components/Nosotros";
import Galeria from "@/components/Galeria";
import Contacto from "@/components/Contacto";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Menu />
      <Reservas />
      <Especialidad />
      <Nosotros />
      <Galeria />
      <Contacto />
      <Footer />
    </main>
  );
}
