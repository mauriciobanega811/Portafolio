import { Playfair_Display, Jost } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-jost",
  display: "swap",
});

export const metadata = {
  title: "Spa Armonía | Relajate, Reconectá, Renacé",
  description:
    "Spa Armonía en Mendoza: masajes descontracturantes, piedras calientes, aromaterapia, faciales premium, circuito spa y reiki. Reservá tu turno online y regalate un momento de calma.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es-AR" className={`${playfair.variable} ${jost.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
