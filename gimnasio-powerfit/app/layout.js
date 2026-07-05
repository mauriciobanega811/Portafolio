import { Anton, Inter } from "next/font/google";
import "./globals.css";

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-heading",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata = {
  title: "Gimnasio PowerFit | Rompé tus límites",
  description:
    "Gimnasio PowerFit en Mendoza: musculación, funcional, spinning, CrossFit, yoga y boxeo. Sumate hoy y empezá a romper tus límites con los mejores entrenadores.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es-AR" className={`${anton.variable} ${inter.variable}`}>
      <body className="bg-neutral-950 text-neutral-50 antialiased">
        {children}
      </body>
    </html>
  );
}
