// ===== Ajustes =====
const NOMBRE = "Iván";
// Día en que se abre la caja 1 (año, mes 1-12, día). Cada caja se abre a las 00:00.
const INICIO = { y: 2026, m: 12, d: 1 };

const REGALOS = [
  { emo: "🧁", titulo: "Una merienda rica", desc: "Tú eliges qué merendamos y yo lo preparo (o lo compro 😇).", tipo: "Dulce" },
  { emo: "🎬", titulo: "Maratón de pelis", desc: "Manta, palomitas y las pelis que tú quieras, sin quejas.", tipo: "Mimos" },
  { emo: "💆", titulo: "Un masaje", desc: "Un masaje relajante de espalda, cuello o donde haga falta.", tipo: "Relax" },
  { emo: "🥞", titulo: "Desayuno en la cama", desc: "Te despierto con el desayuno listo y bien bonito.", tipo: "Dulce" },
  { emo: "🎮", titulo: "Tarde de videojuegos", desc: "Jugamos juntos a lo que tú elijas, Pokémon incluido.", tipo: "Diversión" },
  { emo: "🧺", titulo: "Picnic o paseo", desc: "Un plan al aire libre los dos solos, con snacks.", tipo: "Aventura" },
  { emo: "📅", titulo: "Tú eliges el plan", desc: "Un día entero en el que decides tú. Yo digo que sí.", tipo: "Poder" },
  { emo: "🛁", titulo: "Baño relajante", desc: "Velas, música suave y un baño calentito.", tipo: "Relax" },
  { emo: "🍝", titulo: "Cena hecha por mí", desc: "Te cocino tu cena favorita, con postre.", tipo: "Comida" },
  { emo: "🏆", titulo: "Ganar una discusión", desc: "Úsalo cuando quieras y tienes razón. Sin peros.", tipo: "Legendario" },
  { emo: "🤗", titulo: "Una tarde de abrazos", desc: "Una tarde entera en el sofá, abrazados como Piplup y Oshawott.", tipo: "Mimos" },
  { emo: "🔥", titulo: "Una noche de pasión", desc: "Una noche solo para nosotros dos… 😏", tipo: "Fuego" },
];

// Pegatinas pequeñas repartidas alrededor (imágenes de stickers/).
// x, y = posición en % de la pantalla; r = giro; s = tamaño en px.
// Si falta una imagen, esa pegatina simplemente no sale.
const STICKERS = [
  { imgs: ["mcqueen-sally"], x: 4, y: 8, r: -10, s: 90 },
  { imgs: ["garchomp"], x: 3, y: 40, r: 8, s: 85 },
  { imgs: ["walle-eva"], x: 6, y: 72, r: -6, s: 90 },
  { imgs: ["giratina"], x: 90, y: 6, r: 10, s: 90 },
  { imgs: ["mickey-minnie"], x: 92, y: 38, r: -8, s: 85 },
  { imgs: ["piplup", "oshawott"], x: 89, y: 72, r: 6, s: 70, abrazo: true },
  { imgs: ["piplup", "oshawott"], x: 15, y: 90, r: -5, s: 55, abrazo: true },
  { imgs: ["garchomp"], x: 80, y: 92, r: 12, s: 60 },
  { imgs: ["giratina"], x: 16, y: 2, r: -14, s: 55 },
];

const KEY = "adviento-abiertos";
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const abiertos = new Set(JSON.parse(localStorage.getItem(KEY) || "[]"));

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
STICKERS.forEach((s) => {
  const el = document.createElement("div");
  el.className = "sticker" + (s.abrazo ? " abrazo" : "");
  el.style.left = s.x + "%";
  el.style.top = s.y + "%";
  el.style.setProperty("--r", s.r + "deg");
  el.style.setProperty("--s", s.s + "px");
  s.imgs.forEach((id) => {
    const img = document.createElement("img");
    img.src = `stickers/${id}.png`;
    img.alt = "";
    img.onerror = () => { img.remove(); if (!el.querySelector("img")) el.remove(); };
    el.append(img);
  });
  $("stickers").append(el);
});

// ===== Caja =====
const slots = REGALOS.map((g, i) => {
  const b = document.createElement("button");
  b.type = "button";
  b.className = "slot";
  b.setAttribute("role", "listitem");
  b.innerHTML = `<span class="num">${i + 1}</span><span class="ball" aria-hidden="true"></span><span class="emo" aria-hidden="true"></span>`;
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
  if (e === "opened") return mostrar(i);

  // Abrir: la Poké Ball tiembla 3 veces y ¡atrapado!
  const b = slots[i];
  b.classList.add("opening");
  setTimeout(() => {
    b.classList.remove("opening");
    abiertos.add(i);
    localStorage.setItem(KEY, JSON.stringify([...abiertos]));
    pintar();
    corazones(b);
    mostrar(i);
  }, reduceMotion ? 0 : 1250);
}

function mostrar(i) {
  const g = REGALOS[i];
  $("couponEmoji").textContent = g.emo;
  $("couponDay").textContent = `Día ${i + 1}`;
  $("couponTitle").textContent = `Vale por: ${g.titulo}`;
  $("couponDesc").textContent = g.desc;
  $("couponType").textContent = g.tipo;
  modal.showModal();
  $("closeModal").focus();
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

$("closeModal").addEventListener("click", () => modal.close());
modal.addEventListener("click", (ev) => { if (ev.target === modal) modal.close(); });
grid.addEventListener("mouseleave", () => { actual = null; infoGeneral(); });

// Cada segundo: cuenta atrás y desbloqueo a las 00:00
setInterval(() => {
  pintar();
  actual === null ? infoGeneral() : info(actual);
}, 1000);

pintar();
infoGeneral();
