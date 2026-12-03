const PRODUCTS = {
  multimetro: { name: "Multímetro digital compacto", amount: 1890 },
  "kit-redes": { name: "Kit de cableado RJ45", amount: 2650 },
  "kit-coaxial": { name: "Kit de conectores coaxiales", amount: 2190 },
  "kit-micro": { name: "Kit de mantenimiento microinformático", amount: 1640 },
};

const json = (body, status = 200) => new Response(JSON.stringify(body), {
  status,
  headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
});

function validOrigin(request) {
  const origin = request.headers.get("Origin");
  return origin === new URL(request.url).origin;
}

function testSecret(env) {
  const secret = env.STRIPE_SECRET_KEY;
  return typeof secret === "string" && secret.startsWith("sk_test_") ? secret : null;
}

function isTestSession(session, expectedId) {
  return typeof session?.id === "string"
    && session.id.startsWith("cs_test_")
    && session.livemode === false
    && (!expectedId || session.id === expectedId);
}

async function stripeFetch(path, secret, options = {}) {
  return fetch("https://api.stripe.com/v1/" + path, {
    ...options,
    headers: {
      authorization: "Bearer " + secret,
      ...(options.headers || {}),
    },
  });
}

async function createCheckout(request, env) {
  if (!validOrigin(request)) return json({ error: "Origen no permitido." }, 403);
  const secret = testSecret(env);
  if (!secret) {
    return json({ error: "Stripe no está configurado en modo de prueba. Añade la clave secreta sk_test_ en Cloudflare." }, 503);
  }

  let payload;
  try { payload = await request.json(); } catch { return json({ error: "Solicitud no válida." }, 400); }
  if (!Array.isArray(payload.items) || payload.items.length < 1 || payload.items.length > 10) {
    return json({ error: "El carrito no es válido." }, 400);
  }

  const form = new URLSearchParams();
  const origin = new URL(request.url).origin;
  form.set("mode", "payment");
  form.set("locale", "es");
  form.set("success_url", origin + "/checkout/success?session_id={CHECKOUT_SESSION_ID}");
  form.set("cancel_url", origin + "/checkout?cancelled=1");
  form.set("metadata[demo]", "true");

  let count = 0;
  for (const [index, item] of payload.items.entries()) {
    const product = PRODUCTS[item?.id];
    const quantity = Number(item?.quantity);
    if (!product || !Number.isInteger(quantity) || quantity < 1 || quantity > 10) {
      return json({ error: "Hay un producto o una cantidad no válida." }, 400);
    }
    count += quantity;
    if (count > 20) return json({ error: "El carrito supera el límite de unidades de prueba." }, 400);

    const line = "line_items[" + index + "]";
    form.set(line + "[price_data][currency]", "eur");
    form.set(line + "[price_data][unit_amount]", String(product.amount));
    form.set(line + "[price_data][product_data][name]", product.name);
    form.set(line + "[quantity]", String(quantity));
  }

  const response = await stripeFetch("checkout/sessions", secret, {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: form,
  });
  const result = await response.json();
  if (!response.ok || !result.url || !isTestSession(result) || new URL(result.url).origin !== "https://checkout.stripe.com") {
    return json({ error: "Stripe no pudo crear la sesión de prueba. Revisa la clave de prueba de Cloudflare." }, 502);
  }
  return json({ url: result.url });
}

async function readSession(request, env) {
  const sessionId = new URL(request.url).searchParams.get("session_id") || "";
  if (!/^cs_test_[A-Za-z0-9]+$/.test(sessionId)) return json({ error: "Sesión de prueba no válida." }, 400);
  const secret = testSecret(env);
  if (!secret) return json({ error: "Stripe no está configurado en modo de prueba." }, 503);

  const response = await stripeFetch("checkout/sessions/" + encodeURIComponent(sessionId), secret);
  const result = await response.json();
  if (!response.ok || !isTestSession(result, sessionId)) {
    return json({ error: "No se pudo verificar el pago de prueba." }, 502);
  }
  return json({ status: result.status, payment_status: result.payment_status, demo: result.metadata?.demo === "true" });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    try {
      if (url.pathname === "/api/checkout" && request.method === "POST") return await createCheckout(request, env);
      if (url.pathname === "/api/session" && request.method === "GET") return await readSession(request, env);
      if (url.pathname.startsWith("/api/")) return json({ error: "Ruta de API no encontrada." }, 404);
      return env.ASSETS.fetch(request);
    } catch {
      return json({ error: "No se pudo completar la operación de prueba." }, 500);
    }
  },
};
