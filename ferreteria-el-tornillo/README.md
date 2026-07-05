# Ferretería El Tornillo

Sitio web de marketing para **Ferretería El Tornillo**, un negocio ferretero
familiar de Mendoza, Argentina con más de 30 años de trayectoria. Construido
con Next.js 14 (App Router) y Tailwind CSS.

## Qué incluye

- Landing page completa en español (Argentina): hero, categorías destacadas,
  catálogo de productos filtrable, ofertas, sección "Nosotros", contacto con
  mapa embebido y footer.
- **Cotizador interactivo**: catálogo con más de 18 productos, filtro por
  categoría, selector de cantidad y botón "Agregar". Un panel flotante
  "Mi cotización" permite ver los productos agregados, modificar cantidades,
  quitar ítems, ver el total y enviar el pedido armado directamente por
  WhatsApp con un mensaje detallado. El estado del carrito persiste en
  `localStorage`, por lo que sobrevive a recargas de página.
- Botones de WhatsApp con mensajes prellenados apuntando a
  `https://wa.me/5492610000000`.
- Diseño 100% responsive, con menú hamburguesa en mobile y navegación por
  anclas con scroll suave.
- Todo el diseño visual está hecho con gradientes de Tailwind, formas CSS e
  íconos de `lucide-react` (no se usan fotos externas ni `next/image` con
  imágenes hotlinkeadas).

## Requisitos

- Node.js 18.17 o superior
- npm

## Cómo correrlo localmente

```bash
npm install
npm run dev
```

Luego abrí [http://localhost:3000](http://localhost:3000) en tu navegador.

Para generar el build de producción y probarlo localmente:

```bash
npm run build
npm run start
```

## Cómo desplegar en Vercel

### Opción 1: Desde el dashboard de Vercel

1. Subí este proyecto a un repositorio de GitHub, GitLab o Bitbucket.
2. Entrá a [vercel.com](https://vercel.com) e importá el repositorio.
3. Vercel detecta automáticamente que es un proyecto Next.js: no hace falta
   configurar nada (build command, output directory, etc. quedan por
   defecto).
4. Si este proyecto vive dentro de un repositorio más grande (monorepo),
   asegurate de configurar **Root Directory** apuntando a la carpeta
   `ferreteria-el-tornillo` en la sección *Settings → General → Root
   Directory* del proyecto en Vercel.
5. Hacé clic en **Deploy**.

### Opción 2: Desde la CLI de Vercel

```bash
npm install -g vercel
vercel --prod
```

Si el proyecto está dentro de un repo más grande, ejecutá el comando de
Vercel parado dentro de la carpeta `ferreteria-el-tornillo` (o indicá esa
carpeta como Root Directory cuando la CLI te lo pregunte) para que solo
tome este proyecto de forma independiente.

## Estructura del proyecto

```
ferreteria-el-tornillo/
├── app/
│   ├── layout.js       # Layout raíz, metadata y fuentes (Inter + Oswald)
│   ├── page.js         # Composición de todas las secciones
│   └── globals.css     # Estilos globales y variables de Tailwind
├── components/
│   ├── Navbar.js
│   ├── Hero.js
│   ├── Categories.js
│   ├── ProductCatalog.js   # Catálogo filtrable (cliente)
│   ├── QuoteContext.js     # Estado del cotizador + persistencia localStorage
│   ├── QuotePanel.js       # Panel flotante "Mi cotización"
│   ├── Offers.js
│   ├── About.js
│   ├── Contact.js
│   └── Footer.js
├── lib/
│   ├── products.js     # Catálogo de productos y categorías
│   └── constants.js    # Número de WhatsApp y helper de enlace
└── ...archivos de configuración (next.config.js, tailwind.config.js, etc.)
```

## Personalización rápida

- **Número de WhatsApp**: editar `WHATSAPP_NUMBER` en `lib/constants.js`.
- **Productos y precios**: editar el arreglo `PRODUCTS` en `lib/products.js`.
- **Ofertas**: editar el arreglo `OFFERS` en `lib/products.js`.
- **Dirección, horarios y redes sociales**: editar `components/Contact.js` y
  `components/About.js`.
