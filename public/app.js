const PRODUCTS = [
  {id:"multimetro",name:"Multímetro digital compacto",category:"Electrónica",module:"Electrónica aplicada",price:18.9,emoji:"◉",tone:"tone-yellow",tag:"Básico de laboratorio",description:"Una herramienta práctica para medir tensión, resistencia y continuidad en ejercicios introductorios. Su formato compacto cabe en cualquier mochila de prácticas.",specs:[["Incluye","Multímetro y puntas de prueba"],["Uso","Medidas básicas de laboratorio"],["Módulo asociado","Electrónica aplicada · orientativo"]]},
  {id:"kit-redes",name:"Kit de cableado RJ45",category:"Redes",module:"Configuración de infraestructuras de sistemas de telecomunicaciones",price:26.5,emoji:"⌁",tone:"tone-blue",tag:"Prácticas de red",description:"Un conjunto de práctica para preparar latiguillos Ethernet y comprobar conexiones de red en ejercicios de infraestructura.",specs:[["Incluye","Crimpadora, pelacables y comprobador"],["Uso","Montaje y comprobación de latiguillos"],["Módulo asociado","Configuración de infraestructuras de sistemas de telecomunicaciones · orientativo"]]},
  {id:"kit-coaxial",name:"Kit de conectores coaxiales",category:"Telecomunicaciones",module:"Elementos de sistemas de telecomunicaciones",price:21.9,emoji:"◎",tone:"tone-peach",tag:"Señal y conexión",description:"Conectores y cable de práctica para aprender a preparar y revisar conexiones coaxiales en actividades guiadas.",specs:[["Incluye","Cable coaxial, conectores F y herramienta"],["Uso","Preparación de conexiones de señal"],["Módulo asociado","Elementos de sistemas de telecomunicaciones · orientativo"]]},
  {id:"kit-micro",name:"Kit de mantenimiento microinformático",category:"Informática",module:"Equipos microinformáticos",price:16.4,emoji:"⌘",tone:"",tag:"Cuidado del equipo",description:"Accesorios sencillos para practicar un mantenimiento seguro y ordenado de equipos microinformáticos.",specs:[["Incluye","Pulsera antiestática y destornilladores de precisión"],["Uso","Mantenimiento básico de equipos"],["Módulo asociado","Equipos microinformáticos · orientativo"]]}
];
const CART_KEY = "sti-marketplace-cart-v1";
const app = document.getElementById("app");
let cart = loadCart();
let selectedQty = 1;
let toastTimer;
function loadCart(){try{return JSON.parse(localStorage.getItem(CART_KEY)||"{}")}catch{return {}}}
function saveCart(){localStorage.setItem(CART_KEY,JSON.stringify(cart));updateCount()}
function money(value){return new Intl.NumberFormat("es-ES",{style:"currency",currency:"EUR"}).format(value)}
function safe(text){return String(text).replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]))}
function itemCount(){return Object.values(cart).reduce((sum,qty)=>sum+qty,0)}
function cartRows(){return PRODUCTS.filter(p=>cart[p.id]).map(p=>({...p,qty:cart[p.id]}))}
function cartTotal(){return cartRows().reduce((sum,p)=>sum+p.price*p.qty,0)}
function updateCount(){const count=document.getElementById("cart-count");if(count)count.textContent=itemCount()}
function notify(message){const toast=document.getElementById("toast");toast.textContent=message;toast.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("show"),2400)}
function setActiveNav(page){document.querySelectorAll("[data-nav]").forEach(link=>link.classList.toggle("active",link.dataset.nav===page))}
function route(){const path=decodeURI(location.pathname.replace(/\/+$/,""))||"/";if(path==="/"||path==="/inicio")return {page:"home"};if(path==="/tienda")return {page:"shop"};if(path==="/carrito")return {page:"cart"};if(path==="/checkout/success")return {page:"success"};if(path==="/checkout")return {page:"checkout"};if(path==="/contacto")return {page:"contact"};if(path.startsWith("/producto/"))return {page:"product",product:PRODUCTS.find(p=>p.id===path.split("/")[2])};return {page:"notfound"}}
function go(path){history.pushState({},"",path);selectedQty=1;render();window.scrollTo({top:0,behavior:"smooth"});document.getElementById("app").focus({preventScroll:true});document.body.classList.remove("mobile-nav-open");document.getElementById("menu-toggle").setAttribute("aria-expanded","false")}
function productCard(p){return `<article class="product-card"><a href="/producto/${p.id}" data-link aria-label="Ver ${safe(p.name)}"><div class="product-visual ${p.tone}"><span class="product-tag">${safe(p.tag)}</span><span class="product-emoji" aria-hidden="true">${p.emoji}</span></div></a><div class="product-info"><span class="product-category">${safe(p.category)}</span><h3><a href="/producto/${p.id}" data-link>${safe(p.name)}</a></h3><div class="product-module">1º STI · ${safe(p.module)} <span>(orientativo)</span></div><div class="product-buy"><span class="price">${money(p.price)} <small>IVA incl.</small></span><button class="icon-button" data-add="${p.id}" aria-label="Añadir ${safe(p.name)} al carrito">+</button></div></div></article>`}
function moduleNotice(){return `<div class="module-note"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/></svg><span><strong>Asociación orientativa.</strong> La relación entre los productos y los módulos de 1º STI es una propuesta para esta tienda de demostración. Confírmala con el listado oficial de tu centro.</span></div>`}
function home(){return `<div class="wrap"><section class="hero"><div class="hero-copy"><div class="eyebrow">Material de aula técnica</div><h1>Aprende<br />haciendo<span>.</span></h1><p>Kits y herramientas para llevar tus prácticas de telecomunicaciones, electrónica e informática un paso más allá.</p><div class="hero-cta"><a class="button button-primary" href="/tienda" data-link>Explorar la tienda <span>↗</span></a><a class="text-link" href="#coleccion">Ver selección <span>↓</span></a></div><div class="hero-meta"><div><strong>4</strong>kits de práctica</div><div><strong>1º STI</strong>selección orientativa</div><div><strong>Demo</strong>sin cobro real</div></div></div><div class="hero-art" aria-label="Ilustración decorativa de un multímetro de laboratorio"><div class="art-grid"></div><div class="art-sun"></div><div class="tool-card"><div class="tool-card-top"><span>Lab tools · 01</span><i></i></div><div class="meter"><span class="meter-wave"></span>VΩ</div><div class="tool-card-bottom"><strong>Digital meter</strong><span>STI · LAB</span></div></div><div class="floating-chip"><span class="chip-icon">⌁</span><span>Preparado para<br />la práctica técnica</span></div><span class="art-caption">Equipo de laboratorio · selección 01</span></div></section><div class="trust-row"><div class="trust-item"><span class="trust-icon">⌁</span><span>Prácticas de red<br />y telecomunicaciones</span></div><div class="trust-item"><span class="trust-icon">◉</span><span>Electrónica<br />en el aula</span></div><div class="trust-item"><span class="trust-icon">⌘</span><span>Mantenimiento<br />microinformático</span></div><div class="trust-item"><span class="trust-icon">✓</span><span>Compra de prueba<br />sin pago real</span></div></div><section class="section" id="coleccion"><div class="section-heading"><div><div class="eyebrow">La selección</div><h2>Herramientas para<br />empezar con buen pie.</h2></div><p>Una pequeña colección de materiales que conecta con distintas prácticas del ciclo.</p></div><div class="product-grid">${PRODUCTS.map(productCard).join("")}</div>${moduleNotice()}</section><section class="section"><div class="banner"><div><h2>¿Buscas algo para tu módulo?</h2><p>Explora los kits disponibles y revisa la relación orientativa de cada uno.</p></div><a class="button" href="/tienda" data-link>Ver todos los productos <span>↗</span></a></div></section></div>`}
function shop(){return `<div class="wrap"><section class="page-hero"><div class="eyebrow">Catálogo</div><h1>La tienda de prácticas.</h1><p>Materiales de iniciación para experimentar, montar y comprobar. Cada ficha indica una relación orientativa con 1º STI.</p></section><div class="shop-toolbar"><div class="filter-list" role="group" aria-label="Filtrar productos"><button class="filter-chip active" data-filter="Todos">Todos</button><button class="filter-chip" data-filter="Electrónica">Electrónica</button><button class="filter-chip" data-filter="Redes">Redes</button><button class="filter-chip" data-filter="Telecomunicaciones">Telecomunicaciones</button><button class="filter-chip" data-filter="Informática">Informática</button></div><label class="sort-select">Ordenar: <select id="sort"><option value="featured">Recomendados</option><option value="price-asc">Precio: menor a mayor</option><option value="price-desc">Precio: mayor a menor</option></select></label></div><div id="catalog-grid" class="product-grid catalog-grid">${PRODUCTS.map(productCard).join("")}</div>${moduleNotice()}</div>`}
function productPage(p){if(!p)return `<div class="wrap page-hero"><h1>No encontramos ese producto.</h1><a class="button button-primary" href="/tienda" data-link>Volver a la tienda</a></div>`;return `<div class="wrap"><div class="detail-layout"><div class="detail-visual ${p.tone}"><span class="detail-badge">${safe(p.tag)}</span><span class="detail-emoji" aria-hidden="true">${p.emoji}</span></div><section class="detail-copy"><div class="breadcrumb"><a href="/tienda" data-link>Tienda</a> / ${safe(p.category)}</div><div class="eyebrow">${safe(p.category)} · 1º STI</div><h1>${safe(p.name)}</h1><p class="detail-lead">${safe(p.description)}</p><div class="detail-price">${money(p.price)} <small>IVA incl.</small></div><div class="detail-actions"><div class="quantity-control"><button type="button" data-detail-qty="-1" aria-label="Reducir cantidad">−</button><span id="detail-qty">1</span><button type="button" data-detail-qty="1" aria-label="Aumentar cantidad">+</button></div><button class="button button-primary" data-add="${p.id}" data-qty-source="detail">Añadir al carrito <span>＋</span></button></div><dl class="detail-specs">${p.specs.map(([k,v])=>`<div class="spec-row"><dt>${safe(k)}</dt><dd>${safe(v)}</dd></div>`).join("")}</dl><div class="detail-note"><strong>Módulo asociado (orientativo).</strong> La asociación es una propuesta para esta tienda y debe confirmarse con el listado oficial del centro.</div></section></div></div>`}
function emptyCart(){return `<div class="wrap cart-page"><div class="page-hero"><div class="eyebrow">Tu selección</div><h1>Tu carrito está vacío.</h1></div><div class="empty-state"><div><div class="empty-icon">⌁</div><h2>¿Empezamos por la tienda?</h2><p>Encuentra un kit para tu próxima práctica y añádelo aquí.</p><a class="button button-primary" href="/tienda" data-link>Ir al catálogo <span>↗</span></a></div></div></div>`}
function summaryCard(actionHref,actionText){const subtotal=cartTotal();return `<aside class="summary-card"><h2>Resumen del pedido</h2><div class="summary-line"><span>Productos (${itemCount()})</span><span>${money(subtotal)}</span></div><div class="summary-line"><span>Envío</span><span>Demo</span></div><div class="summary-line total"><span>Total de prueba</span><span>${money(subtotal)}</span></div><a class="button button-primary" href="${actionHref}" data-link>${actionText} <span>↗</span></a><p class="summary-caption">Demostración académica · no se realiza ningún cobro.</p></aside>`}
function cartPage(){const rows=cartRows();if(!rows.length)return emptyCart();return `<div class="wrap cart-page"><section class="page-hero"><div class="eyebrow">Tu selección</div><h1>El carrito.</h1><p>Revisa las unidades antes de continuar con el checkout de demostración.</p></section><div class="cart-layout"><div class="cart-items">${rows.map(p=>`<article class="cart-row"><div class="cart-thumb">${p.emoji}</div><div><h3><a href="/producto/${p.id}" data-link>${safe(p.name)}</a></h3><p>${safe(p.module)} · orientativo</p><button class="remove-link" data-remove="${p.id}">Quitar</button></div><div class="cart-qty"><button data-cart-change="${p.id}" data-delta="-1" aria-label="Reducir unidades">−</button><span>${p.qty}</span><button data-cart-change="${p.id}" data-delta="1" aria-label="Aumentar unidades">+</button></div><span class="cart-row-price">${money(p.price*p.qty)}</span></article>`).join("")}</div>${summaryCard("/checkout","Ir al checkout")}</div></div>`}
const DEMO_ORDER_KEY = "sti-marketplace-demo-order-v1";

function deliveryWindow(postalCode) {
  const code = String(postalCode || "").replace(/\D/g, "");
  const prefix = code.slice(0, 2);
  if (prefix === "07" || prefix === "35" || prefix === "38") {
    return { zone: "Baleares o Canarias", min: 4, max: 7 };
  }
  if (prefix === "51" || prefix === "52") {
    return { zone: "Ceuta o Melilla", min: 5, max: 8 };
  }
  return { zone: "Península", min: 2, max: 4 };
}

function addBusinessDays(start, days) {
  const date = new Date(start);
  let added = 0;
  while (added < days) {
    date.setDate(date.getDate() + 1);
    if (date.getDay() !== 0 && date.getDay() !== 6) added += 1;
  }
  return date;
}

function formatDemoDate(value, includeTime = false) {
  const options = includeTime
    ? { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" }
    : { weekday: "long", day: "numeric", month: "long" };
  return new Intl.DateTimeFormat("es-ES", options).format(new Date(value));
}

function demoOrderSummary() {
  const rows = cartRows().map(p =>
    '<li><span>' + safe(p.name) + ' <small>× ' + p.qty + '</small></span><strong>' +
    money(p.price * p.qty) + '</strong></li>'
  ).join("");
  return '<aside class="summary-card demo-checkout-summary">' +
    '<h2>Resumen del pedido</h2>' +
    '<ul class="demo-order-items">' + rows + '</ul>' +
    '<div class="summary-line"><span>Envío de demostración</span><span>0,00 €</span></div>' +
    '<div class="delivery-preview"><span>Plazo estimado</span><strong id="delivery-preview">Introduce el código postal</strong></div>' +
    '<div class="summary-line total"><span>Total de prueba</span><span>' + money(cartTotal()) + '</span></div>' +
    '<a class="button button-secondary" href="/carrito" data-link>Editar carrito</a>' +
    '<p class="summary-caption">Pedido y envío ficticios para la práctica.</p>' +
    '</aside>';
}

function checkoutPage() {
  if (!itemCount()) return emptyCart();
  return '<div class="wrap checkout-page demo-checkout">' +
    '<section class="page-hero"><div class="eyebrow">Pago seguro de demostración</div>' +
    '<h1>Pasarela de pago.</h1>' +
    '<p>Simula el pago y consulta después el procedimiento del pedido y su plazo estimado de entrega.</p></section>' +
    '<div class="checkout-layout">' +
    '<form class="checkout-form demo-gateway" id="checkout-form">' +
    '<div class="demo-gateway-head"><div class="demo-gateway-brand"><span class="demo-gateway-mark">STI</span>' +
    '<span><strong>STI Pay</strong><small>Pasarela de práctica</small></span></div>' +
    '<span class="demo-mode-badge">MODO DEMO</span></div>' +
    '<div class="demo-payment"><span class="demo-payment-icon">✓</span><span>' +
    '<b>Simulación, sin cobro real</b>No se conecta a Stripe ni a un banco. No introduzcas números de tarjeta reales; elige el resultado de prueba de abajo.</span></div>' +
    '<div class="form-section"><h2>Destino del pedido</h2><div class="form-grid">' +
    '<div class="field"><label for="demo-city">Localidad de destino</label>' +
    '<input id="demo-city" name="city" maxlength="60" autocomplete="off" placeholder="Por ejemplo, Córdoba" required /></div>' +
    '<div class="field"><label for="demo-postal">Código postal de España</label>' +
    '<input id="demo-postal" name="postalCode" inputmode="numeric" pattern="[0-9]{5}" minlength="5" maxlength="5" autocomplete="off" placeholder="14001" title="Escribe un código postal español de 5 cifras" required /></div>' +
    '</div><p class="field-hint">Usa datos ficticios. El destino solo se guarda en esta sesión para mostrar el seguimiento; no se envía a ningún servidor.</p></div>' +
    '<div class="form-section"><h2>Resultado del pago</h2>' +
    '<div class="mock-payment-card" aria-hidden="true"><div class="mock-card-top"><strong>STI PAY</strong><span>TEST</span></div>' +
    '<div class="mock-card-chip"></div><div class="mock-card-number">•••• &nbsp; •••• &nbsp; •••• &nbsp; DEMO</div>' +
    '<div class="mock-card-bottom"><span>TARJETA FICTICIA</span><span>PRUEBA</span></div></div>' +
    '<fieldset class="demo-result-options"><legend>Elige qué respuesta simulará la pasarela</legend>' +
    '<label><input type="radio" name="demo-payment-result" value="approved" checked />' +
    '<span><strong>Pago aprobado</strong><small>Confirma el pedido y muestra su seguimiento.</small></span></label>' +
    '<label><input type="radio" name="demo-payment-result" value="declined" />' +
    '<span><strong>Pago rechazado</strong><small>Muestra un error de prueba y conserva el carrito.</small></span></label>' +
    '</fieldset></div>' +
    '<div id="checkout-error" class="notice-banner" role="status" aria-live="polite" hidden></div>' +
    '<button class="button button-primary demo-pay-button" type="submit">Confirmar pago simulado · ' + money(cartTotal()) + '</button>' +
    '<p class="summary-caption">No se envían datos de tarjeta, personales ni del pedido.</p>' +
    '</form>' + demoOrderSummary() + '</div>' +
    '<div class="notice-banner demo-shipping-note"><strong>Importante:</strong> el seguimiento y los plazos son orientativos para la actividad. No se prepara ni se envía ningún paquete.</div>' +
    '</div>';
}

function successPage() {
  let order = null;
  try { order = JSON.parse(sessionStorage.getItem(DEMO_ORDER_KEY) || "null"); } catch {}
  if (!order) {
    return '<div class="wrap"><section class="checkout-success"><div class="success-icon">!</div>' +
      '<h2>No hay ningún pedido de prueba.</h2><p>Vuelve a la tienda y completa la simulación de pago para ver el seguimiento.</p>' +
      '<a class="button button-primary" href="/tienda" data-link>Volver a la tienda</a></section></div>';
  }

  const placed = new Date(order.createdAt);
  const preparation = addBusinessDays(placed, 1);
  const dispatch = addBusinessDays(placed, 2);
  const etaStart = new Date(order.etaStart);
  const etaEnd = new Date(order.etaEnd);
  const tracking = [
    { title: "Pedido recibido", detail: "Pago de demostración aprobado · " + formatDemoDate(order.createdAt, true), state: "complete" },
    { title: "Preparación", detail: "Etapa prevista · " + formatDemoDate(preparation), state: "upcoming" },
    { title: "En camino", detail: "Salida estimada · " + formatDemoDate(dispatch), state: "upcoming" },
    { title: "Entrega estimada", detail: "Entre el " + formatDemoDate(etaStart) + " y el " + formatDemoDate(etaEnd) + " · " + safe(order.zone), state: "upcoming" }
  ].map(step => '<li class="tracking-step ' + step.state + '"><span class="tracking-marker">' +
    (step.state === "complete" ? "✓" : "") + '</span><div><strong>' + step.title +
    '</strong><p>' + step.detail + '</p></div></li>').join("");

  const items = order.items.map(item => '<li><span>' + safe(item.name) + ' <small>× ' +
    item.quantity + '</small></span><strong>' + money(item.lineTotal) + '</strong></li>').join("");

  return '<div class="wrap checkout-page"><section class="page-hero"><div class="eyebrow">Pedido confirmado</div>' +
    '<h1>Tu pedido de prueba.</h1><p>La pasarela simulada ha aprobado el pago; no se ha realizado ningún cobro.</p></section>' +
    '<section class="order-confirmation"><div class="order-confirmation-head"><div><span class="demo-mode-badge">PEDIDO DEMO</span>' +
    '<h2>Pedido ' + safe(order.number) + '</h2><p>Registrado el ' + formatDemoDate(order.createdAt, true) + '</p></div>' +
    '<div class="order-total"><small>Total de prueba</small><strong>' + money(order.total) + '</strong></div></div>' +
    '<div class="order-facts"><div><span>Destino</span><strong>' + safe(order.city) + ' · ' + safe(order.postalCode) + '</strong></div>' +
    '<div><span>Plazo estimado</span><strong>' + formatDemoDate(etaStart) + ' – ' + formatDemoDate(etaEnd) + '</strong></div></div>' +
    '<h3>Procedimiento del pedido</h3><ol class="order-tracking">' + tracking + '</ol>' +
    '<div class="order-items-panel"><h3>Artículos del pedido</h3><ul class="demo-order-items">' + items + '</ul></div>' +
    '<div class="notice-banner demo-shipping-note"><strong>Seguimiento simulado:</strong> las etapas y fechas muestran un ejemplo académico. No existe una expedición real ni se enviará un paquete.</div>' +
    '<a class="button button-primary" href="/tienda" data-link>Seguir comprando</a></section></div>';
}

function verifyPayment() {}
function contactPage(){return `<div class="wrap contact-page"><section class="page-hero"><div class="eyebrow">Contacto</div><h1>Hablemos de prácticas.</h1><p>¿Tienes una pregunta sobre la selección de kits? Déjanos un mensaje de demostración.</p></section><div class="contact-layout"><aside class="contact-aside"><div class="eyebrow" style="color:#c7df8b">Estamos aquí</div><h2>Una tienda creada para aprender haciendo.</h2><p>Este formulario sirve para mostrar la página de contacto de la práctica. No envía datos ni está conectado a una bandeja de correo.</p><div class="contact-symbol" aria-hidden="true">✳</div><p><strong>STI Marketplace</strong><br />Proyecto educativo · catálogo orientativo</p></aside><form class="contact-form" id="contact-form"><div class="form-grid"><div class="field"><label for="contact-name">Nombre</label><input id="contact-name" name="name" autocomplete="name" required /></div><div class="field"><label for="contact-email">Correo electrónico</label><input id="contact-email" name="email" type="email" autocomplete="email" required /></div><div class="field full"><label for="subject">Asunto</label><select id="subject" name="subject"><option>Consulta sobre un producto</option><option>Consulta sobre la práctica</option><option>Otra consulta</option></select></div><div class="field full"><label for="message">Mensaje</label><textarea id="message" name="message" required></textarea></div></div><button class="button button-primary" type="submit">Enviar mensaje de prueba <span>↗</span></button><div class="notice-banner"><strong>Formulario de demostración:</strong> el mensaje solo se valida en esta página; no se envía a nadie ni se guarda.</div><div id="contact-status" role="status" aria-live="polite"></div></form></div></div>`}
function notFound(){return `<div class="wrap page-hero"><div class="eyebrow">Página no encontrada</div><h1>Esta ruta no existe.</h1><a class="button button-primary" href="/" data-link>Volver al inicio</a></div>`}
function render(){const current=route();setActiveNav(current.page==="home"?"home":current.page==="shop"||current.page==="product"?"shop":current.page==="contact"?"contact":"");const pages={home,shop,cart:cartPage,checkout:checkoutPage,success:successPage,contact:contactPage,notfound:notFound};app.innerHTML=current.page==="product"?productPage(current.product):pages[current.page]();updateCount();app.focus({preventScroll:true});if(current.page==="success")verifyPayment()}
function addToCart(id,qty=1){cart[id]=(cart[id]||0)+qty;saveCart();notify("Añadido al carrito");if(route().page==="cart")render()}
function changeCart(id,delta){cart[id]=Math.max(0,(cart[id]||0)+delta);if(!cart[id])delete cart[id];saveCart();render()}
document.addEventListener("click",event=>{const link=event.target.closest("a[data-link]");if(link){event.preventDefault();go(link.getAttribute("href"));return}const add=event.target.closest("[data-add]");if(add){const qty=add.dataset.qtySource==="detail"?selectedQty:1;addToCart(add.dataset.add,qty);return}const cartChange=event.target.closest("[data-cart-change]");if(cartChange){changeCart(cartChange.dataset.cartChange,Number(cartChange.dataset.delta));return}const remove=event.target.closest("[data-remove]");if(remove){delete cart[remove.dataset.remove];saveCart();render();notify("Producto eliminado");return}const qtyButton=event.target.closest("[data-detail-qty]");if(qtyButton){selectedQty=Math.max(1,Math.min(10,selectedQty+Number(qtyButton.dataset.detailQty)));document.getElementById("detail-qty").textContent=selectedQty;return}const filter=event.target.closest("[data-filter]");if(filter){document.querySelectorAll("[data-filter]").forEach(b=>b.classList.toggle("active",b===filter));applyFilter(filter.dataset.filter);return}});
function applyFilter(category){const sort=document.getElementById("sort")?.value||"featured";let products=category==="Todos"?PRODUCTS:PRODUCTS.filter(p=>p.category===category);if(sort==="price-asc")products=[...products].sort((a,b)=>a.price-b.price);if(sort==="price-desc")products=[...products].sort((a,b)=>b.price-a.price);document.getElementById("catalog-grid").innerHTML=products.length?products.map(productCard).join(""):`<div class="notice-banner">No hay productos en esta categoría.</div>`}
document.addEventListener("change",event=>{if(event.target.id==="sort"){const active=document.querySelector("[data-filter].active")?.dataset.filter||"Todos";applyFilter(active)}});
document.addEventListener("input", event => {
  if (event.target.id !== "demo-postal") return;
  const preview = document.getElementById("delivery-preview");
  if (!preview) return;
  if (!/^\d{5}$/.test(event.target.value)) {
    preview.textContent = "Introduce un código postal";
    return;
  }
  const estimate = deliveryWindow(event.target.value);
  preview.textContent = estimate.min + "–" + estimate.max + " días laborables · " + estimate.zone;
}, true);

document.addEventListener("submit", event => {
  if (event.target.id === "contact-form") {
    event.preventDefault();
    if (!event.target.reportValidity()) return;
    document.getElementById("contact-status").innerHTML = '<div class="notice-banner"><strong>Mensaje de prueba validado.</strong> No se ha enviado ni guardado.</div>';
    event.target.reset();
    return;
  }
  if (event.target.id !== "checkout-form") return;
  event.preventDefault();
  event.stopImmediatePropagation();
  const form = event.target;
  if (!form.reportValidity()) return;

  const button = form.querySelector('button[type="submit"]');
  const status = document.getElementById("checkout-error");
  const result = new FormData(form).get("demo-payment-result");
  if (result === "declined") {
    status.textContent = "Pago de prueba rechazado. No se ha registrado el pedido y el carrito se conserva.";
    status.hidden = false;
    status.classList.add("demo-payment-error");
    button.disabled = false;
    button.textContent = "Reintentar pago simulado";
    return;
  }

  const city = String(new FormData(form).get("city") || "").trim();
  const postalCode = String(new FormData(form).get("postalCode") || "").trim();
  const estimate = deliveryWindow(postalCode);
  const now = new Date();
  const etaStart = addBusinessDays(now, estimate.min);
  const etaEnd = addBusinessDays(now, estimate.max);
  const items = cartRows().map(p => ({
    name: p.name,
    quantity: p.qty,
    lineTotal: p.price * p.qty
  }));
  const order = {
    number: "STI-" + now.toISOString().slice(0, 10).replace(/-/g, "") + "-" +
      Math.random().toString(36).slice(2, 7).toUpperCase(),
    createdAt: now.toISOString(),
    city,
    postalCode,
    zone: estimate.zone,
    etaStart: etaStart.toISOString(),
    etaEnd: etaEnd.toISOString(),
    total: cartTotal(),
    items
  };

  try {
    sessionStorage.setItem(DEMO_ORDER_KEY, JSON.stringify(order));
  } catch {
    status.textContent = "El navegador no pudo guardar el resumen temporal. El carrito sigue intacto.";
    status.hidden = false;
    button.disabled = false;
    return;
  }

  cart = {};
  saveCart();
  go("/checkout/success");
}, true);
document.getElementById("menu-toggle" ).addEventListener("click",event=>{const open=document.body.classList.toggle("mobile-nav-open");event.currentTarget.setAttribute("aria-expanded",String(open))});
window.addEventListener("popstate",render);render();
