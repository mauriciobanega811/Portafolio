import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Intro from "@/components/Intro";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import Process from "@/components/Process";
import StackRow from "@/components/StackRow";
import ContactCTA from "@/components/ContactCTA";

export default function Home() {
  return (
    <main>
      <Hero />
      <Marquee />
      <Intro />
      <Services />
      <Projects />
      <Process />
      <StackRow />
      <ContactCTA />
    </main>
  );
}
