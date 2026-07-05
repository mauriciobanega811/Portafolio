import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Servicios from "@/components/Servicios";
import Estilistas from "@/components/Estilistas";
import Reservar from "@/components/Reservar";
import Galeria from "@/components/Galeria";
import Contacto from "@/components/Contacto";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Servicios />
      <Estilistas />
      <Reservar />
      <Galeria />
      <Contacto />
      <Footer />
    </main>
  );
}
