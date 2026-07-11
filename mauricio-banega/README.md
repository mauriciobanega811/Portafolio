# Mauricio Banega — Portfolio

Sitio personal de Mauricio Banega, desarrollador web freelance y fundador de
[Mavestech](https://www.mavestech.com.ar/). Construido para mostrar a
potenciales clientes el nivel de producto que puede construir para su negocio:
un frontend editorial, asimétrico, con una escena 3D real como pieza central
del hero (no un template genérico de IA).

## Stack

- Next.js 14 (App Router, JavaScript)
- Tailwind CSS (valores custom, sin defaults genéricos)
- three.js + @react-three/fiber + @react-three/drei (escena 3D del hero)
- Framer Motion (scroll reveals, cursor custom, hovers magnéticos)
- next/font/google — Space Grotesk (display), IBM Plex Mono (labels/mono),
  Inter (cuerpo de texto)

## Correr en local

```bash
npm install
npm run dev
```

Abrí [http://localhost:3000](http://localhost:3000).

## Build de producción

```bash
npm run build
npm run start
```

## Deploy a Vercel

1. Subí este proyecto a un repo de GitHub propio (es un proyecto standalone,
   no depende del monorepo `Portafolio`).
2. Entrá a [vercel.com/new](https://vercel.com/new) e importá el repo.
3. Framework preset: Next.js (autodetectado). No hace falta configurar nada
   más — no usa variables de entorno.
4. Deploy. Cada push a `main` genera un nuevo deploy de producción.

## Notas de contenido

- Las tarjetas de la sección "Proyectos" (`components/Projects.js`) apuntan
  por ahora a `#` como demo (placeholder) hasta que cada sitio del repo
  `Portafolio` tenga su propia URL de Vercel — están comentadas en el código
  para actualizarlas fácilmente.
- El email y el WhatsApp de contacto son placeholders
  (`hola@mavestech.com.ar`, `wa.me/5492610000000`) — reemplazar por los
  datos reales de contacto.
