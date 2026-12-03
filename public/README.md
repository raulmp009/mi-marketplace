# STI Marketplace

Tienda adaptable a móvil para productos relacionados de forma orientativa con módulos de 1.º STI. Está preparada para Cloudflare Workers Static Assets y no necesita compilación.

## Qué incluye

- Inicio, catálogo con filtros y fichas individuales.
- Carrito persistente en el navegador.
- Checkout alojado en Stripe Checkout, restringido a modo de prueba.
- Verificación de la sesión de prueba en el Worker antes de confirmar y vaciar el carrito.
- Formulario de contacto de demostración: valida los campos, pero no envía ni guarda mensajes.
- Asociaciones orientativas entre productos y módulos; hay que contrastarlas con el listado oficial del centro.

## Desarrollo local

Con Node.js instalado, desde esta carpeta:

    npm install
    npm run dev

## Stripe en modo de prueba

El Worker solo acepta claves secretas que empiecen por sk_test_. La clave se guarda como secreto en Cloudflare y nunca debe subirse a GitHub ni escribirse en el JavaScript del navegador.

En Cloudflare, abre el Worker mi-marketplace y añade el secreto STRIPE_SECRET_KEY con una clave de prueba de tu cuenta Stripe. Después, vuelve a desplegar el Worker. Mientras falte este secreto, la tienda mostrará un aviso y no iniciará el pago.

El pago usa Stripe Checkout alojado. El carrito y los importes se vuelven a validar en el servidor; el navegador no envía precios. El carrito solo se vacía cuando Stripe confirma una sesión pagada en modo de prueba. No introduzcas una tarjeta real.

## Cloudflare Workers

La raíz del proyecto contiene wrangler.jsonc. Para Workers Builds usa:

- Build command: vacío
- Deploy command: npx wrangler deploy
- Preview command: npx wrangler preview

El Worker sirve los archivos de public/ y atiende las rutas /api/checkout y /api/session.

## Alcance académico

Esta entrega usa HTML, CSS y JavaScript; no es WordPress ni WooCommerce. No debe presentarse como cumplimiento de esos requisitos sin confirmación del profesor. Las relaciones con módulos son orientativas.