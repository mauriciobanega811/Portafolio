# Portafolio — 5 sitios web

Cinco proyectos Next.js 14 (App Router) + Tailwind CSS, cada uno independiente y listo para desplegar en Vercel. Todos en español (Argentina), sin base de datos (las reservas/cotizaciones se simulan en el navegador con `localStorage`), sin fotos externas (todo resuelto con gradientes/íconos para evitar dependencias rotas).

| Carpeta | Rubro | Función particular |
|---|---|---|
| `ferreteria-el-tornillo` | Ferretería | Catálogo filtrable + cotizador flotante (carrito → envío por WhatsApp) |
| `spa-armonia` | Spa | Turnero: servicio → fecha → horario disponible → confirmación |
| `salon-bella-vita` | Peluquería / salón de belleza | Turnero con selección de estilista y disponibilidad propia por profesional |
| `restaurante-sabores-del-sur` | Restaurante | Reserva de mesa con cupo simulado y código de confirmación |
| `gimnasio-powerfit` | Gimnasio | Horario semanal de clases filtrable + reserva de clase de prueba con cupos |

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
