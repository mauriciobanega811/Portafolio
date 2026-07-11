import { Space_Grotesk, IBM_Plex_Mono, Inter } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";
import GrainOverlay from "@/components/GrainOverlay";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata = {
  title: "Mauricio Banega — Desarrollo web a medida",
  description:
    "Sitios web que tu negocio necesita para vender más. Desarrollo a medida en Next.js para pymes y negocios locales, por Mauricio Banega / Mavestech.",
  metadataBase: new URL("https://mauriciobanega.com"),
  openGraph: {
    title: "Mauricio Banega — Desarrollo web a medida",
    description:
      "Sitios web que tu negocio necesita para vender más. Desarrollo a medida en Next.js.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="es-AR"
      className={`${spaceGrotesk.variable} ${ibmPlexMono.variable} ${inter.variable}`}
    >
      <body className="font-body antialiased">
        <GrainOverlay />
        <CustomCursor />
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
