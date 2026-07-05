# Spa Armonía

Sitio web de marketing para **Spa Armonía**, un spa boutique ubicado en
Mendoza, Argentina. Construido con **Next.js 14 (App Router)** en
JavaScript, con **Tailwind CSS** para el diseño y **lucide-react** para
los íconos.

## Qué incluye

- Landing de una sola página con navbar fija, sección hero, catálogo de
  servicios, testimonios, sección "Nosotros" y contacto con mapa embebido.
- **Reservar Turno**: un flujo de reserva de turnos completamente
  interactivo (selección de servicio, calendario de los próximos 14 días
  con domingos deshabilitados, grilla de horarios con disponibilidad
  simulada, formulario de contacto y confirmación). Los turnos
  reservados se guardan en `localStorage` y se listan en "Mis turnos",
  desde donde se pueden cancelar.
- Botones de WhatsApp con mensaje prellenado.
- Diseño 100% responsive, con paleta cálida y elegante (verde esmeralda,
  beige y dorado), sin fotografías externas: todos los elementos
  visuales están hechos con gradientes, formas difuminadas e íconos.

## Cómo correrlo en local

Requisitos: Node.js 18.17 o superior.

```bash
npm install
npm run dev
```

Abrí [http://localhost:3000](http://localhost:3000) en tu navegador.

## Build de producción

```bash
npm run build
npm run start
```

## Cómo desplegar en Vercel

**Opción 1 — Dashboard de Vercel:**

1. Subí este proyecto a un repositorio de GitHub/GitLab/Bitbucket.
2. Entrá a [vercel.com](https://vercel.com) e importá el repositorio.
3. Vercel detecta automáticamente que es un proyecto Next.js — no hace
   falta ninguna configuración adicional.
4. Hacé clic en "Deploy" y listo.

**Opción 2 — Vercel CLI:**

```bash
npm i -g vercel
vercel --prod
```

## Estructura del proyecto

```
spa-armonia/
├── app/
│   ├── globals.css
│   ├── layout.js
│   └── page.js
├── components/
│   ├── About.js
│   ├── Booking.js
│   ├── Contact.js
│   ├── Footer.js
│   ├── Hero.js
│   ├── Navbar.js
│   ├── Services.js
│   ├── Testimonials.js
│   └── servicesData.js
├── next.config.js
├── postcss.config.js
├── tailwind.config.js
└── package.json
```

## Notas

- Este es un proyecto standalone (no forma parte de un monorepo), con su
  propio `package.json`, listo para desplegarse de forma independiente.
- Los números de teléfono y la dirección son de ejemplo — reemplazalos
  por los datos reales del spa antes de publicar el sitio.
