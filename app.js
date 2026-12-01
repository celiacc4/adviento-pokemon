// ===== Ajustes =====
const NOMBRE = "Iván";
// Día en que se abre la caja 1 (año, mes 1-12, día). Cada caja se abre a las 00:00.
const INICIO = { y: 2026, m: 12, d: 1 };

const REGALOS = [
  { emo: "🧁", titulo: "Una merienda rica", desc: "Tú eliges qué merendamos y yo lo preparo (o lo compro 😇).", tipo: "Dulce" },
  { emo: "🎬", titulo: "Maratón de pelis", desc: "Manta, palomitas y las pelis que tú quieras, sin quejas.", tipo: "Mimos" },
  { emo: "💆", titulo: "Un masaje", desc: "Un masaje relajante de espalda, cuello o donde haga falta.", tipo: "Relax" },
  { emo: "🔥", titulo: "Una noche de pasión", desc: "Una noche solo para nosotros dos… 😏", tipo: "Fuego" },
  { emo: "🎮", titulo: "Tarde de videojuegos", desc: "Jugamos juntos a lo que tú elijas, Pokémon incluido.", tipo: "Diversión" },
  { emo: "🧺", titulo: "Picnic o paseo", desc: "Un plan al aire libre los dos solos, con snacks.", tipo: "Aventura" },
  { emo: "📅", titulo: "Tú eliges el plan", desc: "Un día entero en el que decides tú. Yo digo que sí.", tipo: "Poder" },
  { emo: "🛁", titulo: "Baño relajante", desc: "Velas, música suave y un baño calentito.", tipo: "Relax" },
  { emo: "🍝", titulo: "Cena hecha por mí", desc: "Te cocino tu cena favorita, con postre.", tipo: "Comida" },
  { emo: "🏆", titulo: "Ganar una discusión", desc: "Úsalo cuando quieras y tienes razón. Sin peros.", tipo: "Legendario" },
  { emo: "🤗", titulo: "Una tarde de abrazos", desc: "Una tarde entera en el sofá, abrazados como Piplup y Oshawott.", tipo: "Mimos" },
  { emo: "🥞", titulo: "Desayuno en la cama", desc: "Te despierto con el desayuno listo y bien bonito.", tipo: "Dulce" },
];

// Pegatinas repartidas alrededor (archivos de stickers/). Se pueden arrastrar.
// x, y = posición en % de la pantalla; r = giro; s = tamaño en px.
// Si falta una imagen, esa pegatina simplemente no sale.
const STICKERS = [
  { img: "mcqueen-sally.png", x: 7, y: 10, r: -10, s: 120 },
  { img: "garchomp.png", x: 4, y: 42, r: 8, s: 85 },
  { img: "walle-eva.png", x: 7, y: 74, r: -6, s: 115 },
  { img: "giratina.png", x: 91, y: 8, r: 10, s: 90 },
  { img: "piplup-oshawott.png", x: 92, y: 42, r: -8, s: 100 },
  { img: "mcqueen-sally.png", x: 90, y: 76, r: 8, s: 95 },
  { img: "piplup-oshawott.png", x: 16, y: 92, r: -5, s: 70 },
  { img: "garchomp.png", x: 82, y: 93, r: 12, s: 60 },
  { img: "giratina.png", x: 17, y: 3, r: -14, s: 55 },
  // Corazones, flores y estrellas
  { img: "heart.svg", x: 14, y: 26, r: -12, s: 40 },
  { img: "heart-red.svg", x: 3, y: 58, r: 10, s: 34 },
  { img: "flower.svg", x: 13, y: 60, r: 0, s: 44 },
  { img: "daisy.svg", x: 3, y: 88, r: 15, s: 40 },
  { img: "star.svg", x: 15, y: 46, r: 8, s: 32 },
  { img: "heart-red.svg", x: 85, y: 24, r: 12, s: 42 },
  { img: "flower.svg", x: 96, y: 24, r: 20, s: 36 },
  { img: "daisy.svg", x: 84, y: 58, r: -10, s: 46 },
  { img: "heart.svg", x: 96, y: 60, r: -8, s: 32 },
  { img: "star.svg", x: 96, y: 92, r: -12, s: 38 },
  { img: "flower.svg", x: 30, y: 95, r: 10, s: 34 },
  { img: "heart.svg", x: 70, y: 96, r: 6, s: 30 },
  { img: "star.svg", x: 30, y: 3, r: 18, s: 28 },
  { img: "daisy.svg", x: 76, y: 4, r: -6, s: 34 },
];
const POS_KEY = "adviento-pegatinas";

// Se guarda en el navegador: cajas abiertas y vales usados
const KEY = "adviento-abiertos";
const USED_KEY = "adviento-usados";
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const abiertos = new Set(JSON.parse(localStorage.getItem(KEY) || "[]"));
const usados = new Set(JSON.parse(localStorage.getItem(USED_KEY) || "[]"));
const guardar = () => {
  localStorage.setItem(KEY, JSON.stringify([...abiertos]));
  localStorage.setItem(USED_KEY, JSON.stringify([...usados]));
};

const $ = (id) => document.getElementById(id);
const grid = $("grid");
const modal = $("modal");

$("nombre").textContent = NOMBRE;

function fechaCaja(i) {
  return new Date(INICIO.y, INICIO.m - 1, INICIO.d + i, 0, 0, 0);
}

function estado(i) {
  if (abiertos.has(i)) return "opened";
  return new Date() >= fechaCaja(i) ? "ready" : "locked";
}

function cuentaAtras(fecha) {
  let s = Math.max(0, Math.floor((fecha - new Date()) / 1000));
  const d = Math.floor(s / 86400); s %= 86400;
  const h = String(Math.floor(s / 3600)).padStart(2, "0"); s %= 3600;
  const m = String(Math.floor(s / 60)).padStart(2, "0");
  const ss = String(s % 60).padStart(2, "0");
  return (d > 0 ? `${d} d ` : "") + `${h}:${m}:${ss}`;
}

function fechaBonita(f) {
  return f.toLocaleDateString("es-ES", { day: "numeric", month: "long" });
}

// ===== Pegatinas =====
// Recuerda dónde dejó cada pegatina
const posGuardadas = JSON.parse(localStorage.getItem(POS_KEY) || "{}");
let capaTop = 10;

STICKERS.forEach((s, i) => {
  const pos = posGuardadas[i] || s;
  const el = document.createElement("div");
  el.className = "sticker";
  el.style.left = pos.x + "%";
  el.style.top = pos.y + "%";
  el.style.setProperty("--r", s.r + "deg");
  el.style.setProperty("--s", s.s + "px");
  const img = document.createElement("img");
  img.src = `stickers/${s.img}`;
  img.alt = "";
  img.draggable = false;
  img.onerror = () => el.remove();
  el.append(img);
  arrastrable(el, i);
  $("stickers").append(el);
});

function arrastrable(el, i) {
  let dx = 0, dy = 0;
  el.addEventListener("pointerdown", (ev) => {
    ev.preventDefault();
    el.setPointerCapture(ev.pointerId);
    el.classList.add("drag");
    el.style.zIndex = ++capaTop;
    const r = el.getBoundingClientRect();
    dx = ev.clientX - (r.left + r.width / 2);
    dy = ev.clientY - (r.top + r.height / 2);
  });
  el.addEventListener("pointermove", (ev) => {
    if (!el.hasPointerCapture(ev.pointerId)) return;
    const x = Math.min(100, Math.max(0, ((ev.clientX - dx) / innerWidth) * 100));
    const y = Math.min(100, Math.max(0, ((ev.clientY - dy) / innerHeight) * 100));
    el.style.left = x + "%";
    el.style.top = y + "%";
  });
  const soltar = (ev) => {
    if (!el.classList.contains("drag")) return;
    el.classList.remove("drag");
    if (el.hasPointerCapture(ev.pointerId)) el.releasePointerCapture(ev.pointerId);
    posGuardadas[i] = { x: parseFloat(el.style.left), y: parseFloat(el.style.top) };
    localStorage.setItem(POS_KEY, JSON.stringify(posGuardadas));
  };
  el.addEventListener("pointerup", soltar);
  el.addEventListener("pointercancel", soltar);
}

// ===== Caja =====
const slots = REGALOS.map((g, i) => {
  const b = document.createElement("button");
  b.type = "button";
  b.className = "slot";
  b.setAttribute("role", "listitem");
  b.innerHTML = `<span class="num">${i + 1}</span><span class="ball" aria-hidden="true"></span>` +
    `<span class="ball-open" aria-hidden="true"><span class="half top"></span><span class="emo"></span><span class="half bottom"></span></span>`;
  b.addEventListener("click", () => pulsar(i));
  b.addEventListener("mouseenter", () => info(i));
  b.addEventListener("focus", () => info(i));
  grid.append(b);
  return b;
});

function pintar() {
  slots.forEach((b, i) => {
    const e = estado(i);
    b.classList.remove("locked", "ready", "opened");
    b.classList.add(e);
    b.classList.toggle("used", e === "opened" && usados.has(i));
    b.querySelector(".emo").textContent = e === "opened" ? REGALOS[i].emo : "";
    const txt = { locked: "bloqueada", ready: "lista para abrir", opened: "abierta" }[e];
    b.setAttribute("aria-label", `Caja ${i + 1}, ${txt}`);
  });
}

let actual = null;
function info(i) {
  actual = i;
  const e = estado(i);
  if (e === "locked") {
    $("infoTitle").textContent = `Caja ${i + 1} · 🔒`;
    $("infoText").textContent = `Se abre el ${fechaBonita(fechaCaja(i))}. Faltan ${cuentaAtras(fechaCaja(i))}.`;
  } else if (e === "ready") {
    $("infoTitle").textContent = `Caja ${i + 1} · ¡Lista!`;
    $("infoText").textContent = "Pulsa la Poké Ball para atrapar tu regalo.";
  } else {
    $("infoTitle").textContent = `Caja ${i + 1} · ${REGALOS[i].titulo}`;
    $("infoText").textContent = "Ya es tuyo. Pulsa para ver el vale otra vez.";
  }
}

function infoGeneral() {
  const sig = REGALOS.findIndex((_, i) => new Date() < fechaCaja(i));
  if (sig === -1) {
    $("infoTitle").textContent = "¡Caja completa! 🎉";
    $("infoText").textContent = "Has atrapado los 12 vales. Ahora toca canjearlos 😘";
  } else if (sig === 0) {
    $("infoTitle").textContent = "Paciencia, entrenador 😜";
    $("infoText").textContent = `La primera caja se abre en ${cuentaAtras(fechaCaja(0))}.`;
  } else {
    $("infoTitle").textContent = `Hola, ${NOMBRE} ❤`;
    $("infoText").textContent = `La próxima caja se abre en ${cuentaAtras(fechaCaja(sig))}.`;
  }
}

function pulsar(i) {
  const e = estado(i);
  if (e === "locked") {
    const b = slots[i];
    b.classList.remove("nope");
    void b.offsetWidth;
    b.classList.add("nope");
    $("infoTitle").textContent = `¡Aún no, ${NOMBRE}! 😜`;
    $("infoText").textContent = `La caja ${i + 1} se abre en ${cuentaAtras(fechaCaja(i))}.`;
    return;
  }
  if (e === "opened") return mostrar(i, "bolsa");

  // Abrir: la Poké Ball tiembla 3 veces y ¡atrapado!
  const b = slots[i];
  b.classList.add("opening");
  setTimeout(() => {
    b.classList.remove("opening");
    abiertos.add(i);
    guardar();
    pintar();
    pintarMochila();
    corazones(b);
    mostrar(i, "nuevo");
  }, reduceMotion ? 0 : 1250);
}

// ===== Vale (ventana) =====
let valeActual = null;
function mostrar(i, modo) {
  valeActual = i;
  const g = REGALOS[i];
  $("caught").textContent = modo === "nuevo" ? "¡Has atrapado un VALE!" : "Vale de la mochila";
  $("couponEmoji").textContent = g.emo;
  $("couponDay").textContent = `Día ${i + 1}`;
  $("couponTitle").textContent = `Vale por: ${g.titulo}`;
  $("couponDesc").textContent = g.desc;
  $("couponType").textContent = g.tipo;
  $("coupon").classList.toggle("used", usados.has(i));
  $("coupon").classList.remove("stamping");
  $("closeModal").hidden = modo !== "nuevo";
  $("useBtn").hidden = modo === "nuevo" || usados.has(i);
  $("useBtn").textContent = "Usar vale";
  $("useBtn").dataset.paso = "1";
  $("backBtn").hidden = modo === "nuevo";
  if (bag.open) bag.close();
  modal.showModal();
  (modo === "nuevo" ? $("closeModal") : usados.has(i) ? $("backBtn") : $("useBtn")).focus();
}

function usarVale() {
  const btn = $("useBtn");
  // Primer toque: pide confirmar, para no gastarlo sin querer
  if (btn.dataset.paso === "1") {
    btn.dataset.paso = "2";
    btn.textContent = "¿Seguro? ¡Sí, usarlo!";
    return;
  }
  usados.add(valeActual);
  guardar();
  btn.hidden = true;
  $("coupon").classList.add("used", "stamping");
  $("caught").textContent = "¡Vale canjeado! 🎉";
  confeti();
  pintarMochila();
  $("backBtn").focus();
}

// ===== Mochila =====
const bag = $("bag");
function pintarMochila() {
  const lista = $("bagList");
  lista.innerHTML = "";
  const ids = [...abiertos].sort((a, b) => a - b);
  const libres = ids.filter((i) => !usados.has(i)).length;
  $("bagCount").textContent = libres;
  $("bagEmpty").hidden = ids.length > 0;
  ids.forEach((i) => {
    const g = REGALOS[i];
    const li = document.createElement("li");
    const b = document.createElement("button");
    b.type = "button";
    b.className = "bag-item" + (usados.has(i) ? " used" : "");
    b.innerHTML = `<span class="bag-emo" aria-hidden="true"></span><span class="bag-day"></span><span class="bag-title"></span>`;
    b.querySelector(".bag-emo").textContent = g.emo;
    b.querySelector(".bag-day").textContent = `Día ${i + 1}` + (usados.has(i) ? " · USADO" : "");
    b.querySelector(".bag-title").textContent = g.titulo;
    b.addEventListener("click", () => mostrar(i, "bolsa"));
    li.append(b);
    lista.append(li);
  });
}

function guardarEnMochila() {
  modal.close();
  const btn = $("bagBtn");
  btn.classList.remove("bump");
  void btn.offsetWidth;
  btn.classList.add("bump");
}

function confeti() {
  if (reduceMotion) return;
  const colores = ["#ec4899", "#facc15", "#38bdf8", "#a78bfa", "#ef4444", "#34d399"];
  const capa = $("burst");
  for (let k = 0; k < 120; k++) {
    const c = document.createElement("i");
    c.className = "confeti";
    c.style.left = Math.random() * 100 + "vw";
    c.style.background = colores[k % colores.length];
    c.style.setProperty("--d", (Math.random() * 0.8).toFixed(2) + "s");
    c.style.setProperty("--t", (1.8 + Math.random() * 1.4).toFixed(2) + "s");
    c.style.setProperty("--x", (Math.random() * 200 - 100).toFixed(0) + "px");
    capa.append(c);
    setTimeout(() => c.remove(), 3500);
  }
}

function corazones(el) {
  if (reduceMotion) return;
  const r = el.getBoundingClientRect();
  const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
  const iconos = ["❤️", "💖", "✨", "💕", "⭐"];
  for (let k = 0; k < 18; k++) {
    const s = document.createElement("span");
    s.textContent = iconos[k % iconos.length];
    const ang = Math.random() * Math.PI * 2, dist = 80 + Math.random() * 120;
    s.style.left = cx + "px";
    s.style.top = cy + "px";
    s.style.setProperty("--x", Math.cos(ang) * dist + "px");
    s.style.setProperty("--y", Math.sin(ang) * dist + "px");
    $("burst").append(s);
    setTimeout(() => s.remove(), 1500);
  }
}

$("closeModal").addEventListener("click", guardarEnMochila);
$("useBtn").addEventListener("click", usarVale);
$("backBtn").addEventListener("click", () => { modal.close(); pintarMochila(); bag.showModal(); });
$("bagBtn").addEventListener("click", () => { pintarMochila(); bag.showModal(); });
$("bagClose").addEventListener("click", () => bag.close());
modal.addEventListener("click", (ev) => { if (ev.target === modal) modal.close(); });
bag.addEventListener("click", (ev) => { if (ev.target === bag) bag.close(); });
grid.addEventListener("mouseleave", () => { actual = null; infoGeneral(); });

// Cada segundo: cuenta atrás y desbloqueo a las 00:00
setInterval(() => {
  pintar();
  actual === null ? infoGeneral() : info(actual);
}, 1000);

pintar();
pintarMochila();
infoGeneral();
