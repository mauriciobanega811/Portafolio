import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Categories from "../components/Categories";
import ProductCatalog from "../components/ProductCatalog";
import Offers from "../components/Offers";
import About from "../components/About";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import QuotePanel from "../components/QuotePanel";
import { QuoteProvider } from "../components/QuoteContext";

export default function Home() {
  return (
    <QuoteProvider>
      <Navbar />
      <main>
        <Hero />
        <Categories />
        <ProductCatalog />
        <Offers />
        <About />
        <Contact />
      </main>
      <Footer />
      <QuotePanel />
    </QuoteProvider>
  );
}
