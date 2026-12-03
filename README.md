# Mi Marketplace STI

Tienda educativa de ejemplo para productos relacionados de forma orientativa con módulos de 1.º STI.

Incluye catálogo, fichas, carrito persistente y una finalización de compra con Stripe Checkout en modo de prueba. No se realizan cargos reales.

## Desarrollo local

```sh
npm install
npm run dev
```

## Cloudflare Workers

El proyecto usa Workers Static Assets. Configura la clave secreta de Stripe de prueba en Cloudflare con el nombre `STRIPE_SECRET_KEY` antes de activar el checkout. La clave nunca debe publicarse en el repositorio.

```sh
npx wrangler deploy
```
