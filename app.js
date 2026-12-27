const $ = id => document.getElementById(id);
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Timeline ---------- */
const events = EVENTS;
const last = events.length - 1;
const range = $("range"), stage = $("stage"), track = $("track");
let pos = 0;        // where we are; 1.5 is halfway between events 1 and 2
let current = -1;   // nearest whole event
let aim = 0;        // the event we are heading for
let frame = 0;

function add(parent, tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text) el.textContent = text;
  parent.append(el);
  return el;
}

function addPhoto(parent, event, alt) {
  const img = add(parent, "img");
  img.alt = alt;
  img.draggable = false;
  img.src = event.photo;
}

const mounts = [];
const slides = events.map((event, i) => {
  // The picture on the projector screen
  const slide = add(track, "article", "slide" + (event.photo ? "" : " no-photo"));
  if (event.photo) {
    const figure = add(slide, "figure");
    addPhoto(figure, event, event.alt || event.title);
    if (event.credit) {
      const link = add(add(figure, "figcaption"), "a", "", event.credit);
      link.href = event.creditLink;
      link.target = "_blank";
      link.rel = "noopener";
      link.draggable = false;
    }
  }
  const words = add(slide, "div", "words");
  const when = add(words, "p", "when", String(event.year));
  if (event.date) add(when, "span", "date", event.date);
  add(words, "h2", "", event.title);
  if (event.story) add(words, "p", "story", event.story);

  // The matching little slide in the tray
  const mount = add($("mounts"), "div", "mount");
  mount.style.setProperty("--at", last ? i / last : 0);
  mount.style.setProperty("--tilt", ((i * 37) % 7 - 3) * .7 + "deg");
  const film = add(mount, "div", "film");
  if (event.photo) addPhoto(film, event, "");
  add(mount, "span", "", String(event.tray || event.year));
  mounts.push(mount);
  return slide;
});
range.max = last;

function render() {
  // The picture drifts out of focus between slides and sharpens on arrival
  const between = Math.abs(pos - Math.round(pos)) * 2;
  track.style.transform = `translateX(${-pos * 100}%)`;
  track.style.filter = calm || between < .01 ? "" : `blur(${(between * 7).toFixed(2)}px)`;
  mounts.forEach((mount, i) => {
    const away = Math.abs(i - pos);
    mount.style.setProperty("--lift", Math.max(0, 1 - away).toFixed(3));
    mount.style.zIndex = Math.round(1000 - away * 10);
  });
  range.value = pos;

  const nearest = Math.round(pos);
  if (nearest === current) return;
  current = nearest;
  slides.forEach((slide, i) => { slide.inert = i !== current; });
  range.setAttribute("aria-valuetext", `${events[current].year}, ${events[current].title}`);
  $("prev").disabled = current === 0;
  $("next").disabled = current === last;
}

const clamp = n => Math.max(0, Math.min(last, n));
function moveTo(n) { cancelAnimationFrame(frame); pos = clamp(n); aim = Math.round(pos); render(); }

function goTo(n) {
  const start = pos, end = aim = clamp(n), began = performance.now();
  cancelAnimationFrame(frame);
  $("status").textContent = `${events[end].year}, ${events[end].title}`;
  if (calm) return moveTo(end);
  (function tick(now) {
    const t = Math.max(0, Math.min(1, (now - began) / 550));
    pos = start + (end - start) * (1 - (1 - t) ** 3);
    if (t === 1) pos = end;
    render();
    if (t < 1) frame = requestAnimationFrame(tick);
  })(began);
}

range.addEventListener("input", () => moveTo(Number(range.value)));
range.addEventListener("change", () => goTo(Math.round(pos)));
$("prev").addEventListener("click", () => goTo(aim - 1));
$("next").addEventListener("click", () => goTo(aim + 1));
document.addEventListener("keydown", e => {
  if ($("welcome").open || e.altKey || e.ctrlKey || e.metaKey) return;
  const target = { ArrowLeft: aim - 1, ArrowRight: aim + 1, Home: 0, End: last }[e.key];
  if (target === undefined) return;
  e.preventDefault();
  goTo(target);
});

// Swipe or drag the event itself
let drag = null;
stage.addEventListener("pointerdown", e => {
  if (e.button === 0) drag = { x: e.clientX, from: pos, at: current, moving: false };
});
stage.addEventListener("pointermove", e => {
  if (!drag) return;
  const dx = e.clientX - drag.x;
  if (!drag.moving && Math.abs(dx) > 8) {
    drag.moving = true;
    stage.setPointerCapture(e.pointerId);
    stage.classList.add("dragging");
  }
  if (drag.moving) moveTo(drag.from - dx / stage.clientWidth);
});
function endDrag() {
  if (drag && drag.moving) {
    const moved = pos - drag.from;
    goTo(Math.abs(moved) > .12 ? drag.at + Math.sign(moved) : drag.at);
  }
  drag = null;
  stage.classList.remove("dragging");
}
stage.addEventListener("pointerup", endDrag);
stage.addEventListener("pointercancel", endDrag);
window.addEventListener("pointerup", () => { if (drag && !drag.moving) drag = null; });
render();

/* ---------- Birthday pop-up ---------- */
const welcome = $("welcome"), canvas = $("confetti"), ctx = canvas.getContext("2d");
const PAPER = ["#f2b431", "#d4401f", "#f58fb0", "#fff4dc", "#4fb3a5", "#f07a2b"];
let bits = [], raining = false, before = 0;

function sizeCanvas() {
  const scale = Math.min(devicePixelRatio || 1, 2);
  canvas.width = innerWidth * scale;
  canvas.height = innerHeight * scale;
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
}

function burst(popper) {
  const box = popper.getBoundingClientRect();
  const way = popper.classList.contains("left") ? 1 : -1;
  const x = box.left + box.width * (way === 1 ? .57 : .43), y = box.top + box.height * .45;
  const power = Math.sqrt(innerHeight / 800);
  for (let i = 0; i < 110; i++) {
    const angle = (58 + (Math.random() - .5) * 56) * Math.PI / 180;
    const speed = (350 + Math.random() * 900) * power;
    bits.push({
      x, y, vx: Math.cos(angle) * speed * way, vy: -Math.sin(angle) * speed,
      w: 6 + Math.random() * 7, h: 8 + Math.random() * 12, streamer: Math.random() < .14,
      turn: Math.random() * 6, spin: (Math.random() - .5) * 12, colour: PAPER[i % PAPER.length]
    });
  }
  if (!raining) { raining = true; before = performance.now(); requestAnimationFrame(fall); }
}

function fall(now) {
  const dt = Math.min(.033, Math.max(0, (now - before) / 1000));
  before = now;
  ctx.clearRect(0, 0, innerWidth, innerHeight);
  bits = bits.filter(b => b.y < innerHeight + 40);
  for (const b of bits) {
    b.vx *= 1 - 1.3 * dt;
    b.vy = Math.min(b.vy * (1 - .9 * dt) + 850 * dt, 260);
    b.x += (b.vx + Math.sin(b.turn) * 30) * dt;
    b.y += b.vy * dt;
    b.turn += b.spin * dt;
    ctx.save();
    ctx.translate(b.x, b.y);
    ctx.rotate(b.turn);
    if (b.streamer) {
      ctx.strokeStyle = b.colour;
      ctx.lineWidth = 4;
      ctx.beginPath();
      for (let i = 0; i <= 24; i++) ctx.lineTo(i * 1.8 - 22, Math.sin(i * .8) * 6);
      ctx.stroke();
    } else {
      ctx.fillStyle = b.colour;
      ctx.scale(1, Math.cos(b.turn * 1.7));
      ctx.fillRect(-b.w / 2, -b.h / 2, b.w, b.h);
    }
    ctx.restore();
  }
  raining = bits.length > 0 && welcome.open;
  if (raining) requestAnimationFrame(fall);
}

function pop(popper) {
  if (calm || popper.classList.contains("pop")) return;
  popper.classList.add("pop");
  setTimeout(() => { if (welcome.open) burst(popper); }, 320);
  setTimeout(() => popper.classList.remove("pop"), 600);
}

const poppers = [...document.querySelectorAll(".popper")];
poppers.forEach(p => p.addEventListener("click", () => pop(p)));
$("view").addEventListener("click", () => welcome.close());
welcome.addEventListener("close", () => {
  document.body.classList.add("lights-off");
  range.focus({ preventScroll: true });
});
addEventListener("resize", sizeCanvas);
sizeCanvas();
welcome.showModal();
setTimeout(() => pop(poppers[0]), 450);
setTimeout(() => pop(poppers[1]), 800);
