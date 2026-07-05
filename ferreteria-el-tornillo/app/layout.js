import { Inter, Oswald } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const oswald = Oswald({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-heading",
  display: "swap",
});

export const metadata = {
  title: "Ferretería El Tornillo | Todo para tu obra y hogar",
  description:
    "Ferretería El Tornillo en Mendoza: herramientas manuales y eléctricas, electricidad, plomería, pinturas y tornillería. Más de 30 años atendiendo a la comunidad. Cotizá por WhatsApp.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es-AR" className={`${inter.variable} ${oswald.variable}`}>
      <body className="font-body bg-white text-slate-900 antialiased">
        {children}
      </body>
    </html>
  );
}
