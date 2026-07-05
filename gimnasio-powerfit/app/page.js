import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Clases from "@/components/Clases";
import Horarios from "@/components/Horarios";
import Planes from "@/components/Planes";
import Instructores from "@/components/Instructores";
import Instalaciones from "@/components/Instalaciones";
import Contacto from "@/components/Contacto";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Clases />
        <Horarios />
        <Planes />
        <Instructores />
        <Instalaciones />
        <Contacto />
      </main>
      <Footer />
    </>
  );
}
