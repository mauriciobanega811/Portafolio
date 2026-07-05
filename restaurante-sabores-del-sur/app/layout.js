import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata = {
  title: "Restaurante Sabores del Sur | Cocina de autor con identidad regional",
  description:
    "Sabores del Sur es un restaurante de cocina de autor en Mendoza que celebra los sabores regionales argentinos: parrilla, asado patagónico, vinos de la casa y una experiencia gastronómica inolvidable. Reservá tu mesa online.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es-AR" className={`${cormorant.variable} ${inter.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
