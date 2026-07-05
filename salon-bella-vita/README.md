# Salón Bella Vita

Sitio web de marketing para **Salón Bella Vita**, un salón de belleza ubicado
en Mendoza, Argentina. Construido con Next.js 14 (App Router) y Tailwind CSS.

## ¿Qué incluye?

- Landing page completa: inicio, servicios (cabello, uñas y estética),
  presentación del equipo de estilistas, galería de antes/después y contacto
  con mapa embebido.
- **Sistema de reserva de turnos** paso a paso: elección de servicio,
  estilista, fecha (próximos 14 días, cerrado los domingos) y horario, con
  disponibilidad simulada de forma independiente para cada estilista. Los
  turnos confirmados se guardan en `localStorage` y se listan en "Mis
  turnos", donde se pueden cancelar.
- Botones de contacto directo por WhatsApp con mensaje prellenado.
- Diseño 100% responsive, con navbar fija y menú hamburguesa en mobile.
- Todos los estilos e íconos se generan con Tailwind CSS y `lucide-react`
  (sin fotos externas ni `next/image`).

## Cómo correrlo localmente

Requisitos: Node.js 18.17 o superior.

```bash
npm install
npm run dev
```

Abrí [http://localhost:3000](http://localhost:3000) en tu navegador.

## Cómo compilarlo para producción

```bash
npm run build
npm start
```

## Cómo deployarlo en Vercel

### Opción 1: desde el dashboard de Vercel

1. Subí este proyecto a un repositorio de GitHub/GitLab/Bitbucket.
2. Entrá a [vercel.com](https://vercel.com) e importá el repositorio.
3. Vercel detecta automáticamente que es un proyecto Next.js — no hace falta
   configurar nada (build command, output y framework quedan seteados solos).
4. Hacé clic en **Deploy** y listo.

### Opción 2: desde la CLI de Vercel

```bash
npm install -g vercel
vercel --prod
```

Seguí las instrucciones en pantalla (elegir cuenta, nombre del proyecto,
directorio, etc.) y Vercel se encarga del resto.

## Estructura del proyecto

```
salon-bella-vita/
├── app/
│   ├── layout.js       # Metadata, fuentes (Cormorant Garamond + Poppins)
│   ├── page.js         # Composición de todas las secciones
│   └── globals.css     # Tailwind + variables de paleta de color
├── components/
│   ├── data.js          # Servicios, estilistas y utilidades de formato
│   ├── bookingUtils.js  # Lógica de fechas y disponibilidad por estilista
│   ├── Navbar.js
│   ├── Hero.js
│   ├── Servicios.js
│   ├── Estilistas.js
│   ├── Reservar.js       # Flujo de reserva de turnos (feature principal)
│   ├── Galeria.js
│   ├── Contacto.js
│   └── Footer.js
├── next.config.js
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

## Notas de diseño

Paleta chic y femenina pensada para un salón de belleza premium: rosa
(`rose-600` / `rose-700`) como color principal, secciones en negro/gris
oscuro (`neutral-900`) para contraste, fondos crema y detalles dorados.
Tipografía serif elegante (Cormorant Garamond) para títulos y Poppins para
el resto del texto.
