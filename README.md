# Portafolio

Seis proyectos Next.js 14 (App Router) + Tailwind CSS, cada uno independiente y listo para desplegar en Vercel. Cinco son demos de sitios para distintos rubros (para mostrarle a clientes); el sexto es el portafolio personal de Mauricio Banega que las muestra todas.

| Carpeta | Qué es | Función particular |
|---|---|---|
| `ferreteria-el-tornillo` | Demo — Ferretería | Catálogo filtrable + cotizador flotante (carrito → envío por WhatsApp) |
| `spa-armonia` | Demo — Spa | Turnero: servicio → fecha → horario disponible → confirmación |
| `salon-bella-vita` | Demo — Peluquería / salón de belleza | Turnero con selección de estilista y disponibilidad propia por profesional |
| `restaurante-sabores-del-sur` | Demo — Restaurante | Reserva de mesa con cupo simulado y código de confirmación |
| `gimnasio-powerfit` | Demo — Gimnasio | Horario semanal de clases filtrable + reserva de clase de prueba con cupos |
| `mauricio-banega` | Portafolio personal | Landing con escena 3D (react-three-fiber), cursor a medida y showcase de los 5 sitios de arriba |

Los cinco primeros: todos en español (Argentina), sin base de datos (las reservas/cotizaciones se simulan en el navegador con `localStorage`), sin fotos externas (todo resuelto con gradientes/íconos para evitar dependencias rotas).

## Correr un sitio en local

```bash
cd nombre-de-la-carpeta
npm install
npm run dev
```

Abrir `http://localhost:3000`.

## Deploy en Vercel

Cada carpeta es un proyecto Next.js independiente:

1. Subir cada carpeta a su propio repositorio de Git (o un monorepo con 5 repos/branches, como prefieras).
2. En Vercel: **Add New Project** → importar el repo.
3. Framework se detecta solo como **Next.js**. Si el repo contiene las 5 carpetas juntas, configurar **Root Directory** apuntando a la carpeta del sitio que se está importando (una importación por sitio = un proyecto de Vercel).
4. No requiere variables de entorno. Deploy directo.

Alternativa por CLI: `npx vercel --prod` parado dentro de cada carpeta.

## Pendiente antes de producción real

Todos los sitios usan datos de ejemplo (dirección "Mendoza, Argentina" genérica, número de WhatsApp placeholder `+54 9 261 000-0000`, precios/servicios de ejemplo). Antes de publicarlos para un cliente real hay que reemplazar:
- Número de WhatsApp (`lib`/`constants` según el sitio)
- Dirección y mapa
- Precios, servicios/productos e imágenes reales (hoy son placeholders visuales, no fotos)
- Redes sociales (links son `href="#"` o genéricos)

En `mauricio-banega/components/Projects.js`, los links "Ver demo" de los 5 proyectos apuntan a `#` — reemplazar por la URL real de Vercel de cada demo una vez desplegada.
