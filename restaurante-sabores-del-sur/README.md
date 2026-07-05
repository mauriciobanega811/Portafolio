# Sabores del Sur 🍷

Sitio web de marketing para **Sabores del Sur**, un restaurante de cocina de
autor con identidad regional argentina ubicado en Mendoza. El sitio presenta
el menu, la historia del restaurante, una galeria, informacion de contacto y
un sistema completo de **reserva de mesas online** con simulacion de
disponibilidad horaria.

Construido con **Next.js 14 (App Router)**, **React**, **Tailwind CSS** y
**lucide-react**. Todo el contenido esta en espanol (Argentina) y los precios
en pesos argentinos (ARS).

## Caracteristicas

- Landing page completa: hero, menu con pestañas, especialidad del chef,
  nosotros, galeria, contacto con mapa embebido y footer.
- Navbar fija con menu hamburguesa en mobile y scroll suave a anclas internas.
- **Reserva de mesas** (la funcionalidad principal): selector de fecha (proximos
  14 dias), franjas horarias de almuerzo y cena en pasos de 30 minutos con
  horarios sin disponibilidad simulados por dia, selector de cantidad de
  comensales, formulario de contacto con validacion, generacion de un codigo
  de reserva unico y persistencia en `localStorage` con listado de "Mis
  reservas" y opcion de cancelar.
- Botones de WhatsApp con mensaje prellenado.
- Diseño 100% responsive, sin fotografia real: toda la estetica se construye
  con gradientes Tailwind e iconos de `lucide-react`.

## Requisitos

- Node.js 18.17 o superior
- npm

## Como correr el proyecto localmente

```bash
npm install
npm run dev
```

Luego abri [http://localhost:3000](http://localhost:3000) en tu navegador.

Para generar el build de produccion localmente:

```bash
npm run build
npm run start
```

## Estructura del proyecto

```
app/
  layout.js       # Layout raiz, fuentes (Cormorant + Inter) y metadata
  page.js         # Composicion de todas las secciones
  globals.css     # Estilos globales y variables de paleta
components/
  Navbar.js       # Barra de navegacion con menu mobile
  Hero.js         # Seccion principal
  Menu.js         # Carta con pestañas (client component)
  Reservas.js     # Sistema de reservas (client component)
  Especialidad.js # Plato destacado del chef
  Nosotros.js     # Historia del restaurante
  Galeria.js      # Grilla de tarjetas ilustrativas
  Contacto.js     # Datos de contacto, mapa y delivery
  Footer.js       # Pie de pagina
```

## Deploy en Vercel

### Opcion 1: desde el dashboard de Vercel

1. Subi este proyecto a un repositorio de GitHub/GitLab/Bitbucket.
2. Entra a [vercel.com](https://vercel.com) e importa el repositorio.
3. Vercel detecta automaticamente que es un proyecto Next.js: no hace falta
   configurar nada (framework preset "Next.js", build command y output
   quedan por defecto).
4. Hace click en **Deploy** y listo.

### Opcion 2: con Vercel CLI

```bash
npm install -g vercel
vercel --prod
```

Segui las instrucciones en pantalla (login, seleccionar/crear proyecto) y en
minutos vas a tener una URL de produccion.

## Notas

- No se utilizan imagenes externas ni `next/image` con fotografias: toda la
  parte visual se resuelve con gradientes de Tailwind e iconografia, para que
  el sitio no dependa de assets externos.
- El mapa de la seccion de contacto es un embed estatico de Google Maps sin
  necesidad de API key.
- Los datos de reservas se guardan unicamente en el `localStorage` del
  navegador del usuario (no hay backend/base de datos).
