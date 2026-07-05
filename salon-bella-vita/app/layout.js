import { Cormorant_Garamond, Poppins } from "next/font/google";
import "./globals.css";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const body = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

export const metadata = {
  title: "Salón Bella Vita | Tu mejor versión empieza acá",
  description:
    "Salón de belleza en Mendoza especializado en color, cortes, uñas y estética facial. Reservá tu turno online con nuestras estilistas expertas y descubrí tu mejor versión.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es-AR" className={`${display.variable} ${body.variable}`}>
      <body className="font-body antialiased">{children}</body>
    </html>
  );
}
