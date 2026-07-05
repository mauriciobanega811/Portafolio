# Gimnasio PowerFit

Sitio web de marketing para **Gimnasio PowerFit**, un gimnasio ubicado en
Mendoza, Argentina. Construido con **Next.js 14 (App Router)** y **JavaScript**
(sin TypeScript), estilizado con **Tailwind CSS** y con íconos de
**lucide-react**.

Es un proyecto independiente (no forma parte de un monorepo), pensado para
desplegarse solo en Vercel.

## Contenido del sitio

- Navbar fija con menú responsive (hamburguesa en mobile) y botón de WhatsApp.
- Hero con llamados a la acción hacia "Planes" y "Horarios".
- Sección de clases (Funcional, Spinning, CrossFit, Yoga, Boxeo, Musculación libre).
- **Horarios**: agenda semanal interactiva con filtros por día y por
  disciplina, reserva de clase de prueba gratis mediante un formulario
  (nombre, teléfono, email), descuento de cupos en tiempo real, estado
  "Completo" para clases sin cupo, y persistencia de las reservas en
  `localStorage` con opción de cancelar cada una.
- Planes de membresía (Mensual, Trimestral, Anual) con botones directos a
  WhatsApp.
- Instructores, instalaciones, contacto (con mapa embebido de Google Maps) y
  footer.

Todos los textos están en español (Argentina) y los precios en pesos
argentinos (formato `$18.000`).

## Requisitos

- Node.js 18.17 o superior
- npm

## Cómo correrlo en local

```bash
npm install
npm run dev
```

Abrí [http://localhost:3000](http://localhost:3000) en el navegador.

## Cómo generar el build de producción

```bash
npm run build
npm start
```

## Cómo desplegarlo en Vercel

### Opción 1: desde el dashboard de Vercel

1. Subí este proyecto a un repositorio de Git (GitHub, GitLab o Bitbucket).
2. Entrá a [vercel.com](https://vercel.com) e importá el repositorio.
3. Vercel detecta automáticamente que es un proyecto Next.js — no hace falta
   configurar nada (zero config).
4. Hacé clic en "Deploy" y listo.

### Opción 2: con la CLI de Vercel

```bash
npm i -g vercel
vercel --prod
```

Seguí las instrucciones en pantalla la primera vez (elegir cuenta, nombre de
proyecto, etc.). Las próximas veces con `vercel --prod` alcanza para
desplegar a producción.

## Notas técnicas

- No se usa `next/image` con fotos externas: todo el diseño visual se logra
  con gradientes de Tailwind, formas geométricas y íconos de `lucide-react`.
- El componente `components/Horarios.js` es un client component (`"use client"`)
  porque usa `useState`, `useEffect` y `localStorage`. El resto de las
  secciones son server components estáticos.
- El número de WhatsApp de contacto (`+54 9 261 000-0000`) se define en
  `lib/whatsapp.js` — reemplazalo por el número real del gimnasio antes de
  publicar el sitio.
