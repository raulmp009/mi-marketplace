# STI Marketplace

Tienda adaptable a móvil para productos relacionados de forma orientativa con módulos de 1.º STI. Está preparada para Cloudflare Workers Static Assets y no necesita compilación ni cuenta de Stripe.

## Qué incluye

- Inicio, catálogo con filtros y fichas individuales.
- Carrito persistente en el navegador.
- Pasarela visual de pago simulado con resultado aprobado o rechazado.
- Confirmación de pedido de prueba con resumen, destino, procedimiento y estimación de entrega.
- Cálculo orientativo en días laborables: Península (2–4), Baleares/Canarias (4–7), Ceuta/Melilla (5–8).
- El pedido de demostración se guarda solo en la sesión del navegador. No se envían datos de tarjeta, personales ni del pedido y no se realiza ningún cobro.
- Formulario de contacto de demostración: valida los campos, pero no envía ni guarda mensajes.
- Asociaciones orientativas entre productos y módulos; hay que contrastarlas con el listado oficial del centro.

## Desarrollo local

Con Node.js instalado, desde esta carpeta:

    npm install
    npm run dev

## Pasarela de pago simulada

La pasarela “STI Pay” es una simulación académica: no está conectada con Stripe, un banco ni otro proveedor. En el checkout puedes simular un pago aprobado para registrar el pedido y ver su seguimiento, o un pago rechazado para comprobar que el carrito se conserva.

No introduzcas datos reales de tarjeta ni información personal. El destino postal sirve únicamente para mostrar un plazo estimado de ejemplo. No existe envío físico ni seguimiento logístico real.

## Cloudflare Workers

La raíz del proyecto contiene wrangler.jsonc. Para Workers Builds:

- Build command: vacío
- Deploy command: npx wrangler deploy
- Preview command: npx wrangler preview

El Worker sirve los archivos estáticos de public/; el checkout funciona en el navegador y no necesita claves secretas.

## Alcance académico

Esta entrega usa HTML, CSS y JavaScript; no es WordPress ni WooCommerce. No debe presentarse como cumplimiento de esos requisitos sin confirmación del profesor. Las relaciones con módulos son orientativas.