// Background wall of fake viral "news shorts", breaking-news ticker, and confetti.
// The cards and headlines come from background.js. Edit that file, not this one.

// Fake relatives for the reveal screen (Christmas food family — never real participants).
const RELATIVES = [
  'Puto Bumbong', 'Bibingka', 'Leche Flan', 'Queso de Bola', 'Hamon', 'Lechon', 'Spaghetti',
  'Fruit Salad', 'Buko Pandan', 'Ensaymada', 'Pancit', 'Lumpia', 'Hotdog sa Stick', 'Mango Float',
];
const RELATIONS = ['kapatid ni', 'tito ni', 'pinsan ni', 'ninong ni', 'pamangkin ni', 'kuya ni', 'apo ni', 'uncle ni'];

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const rand = (min, max) => Math.random() * (max - min) + min;
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function el(tag, cls, text) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text !== undefined) n.textContent = text;
  return n;
}

function makeShort(item) {
  const s = el('div', 'short');
  s.style.setProperty('--bg', `linear-gradient(160deg, ${item.color || '#c62828'}, #000)`);
  if (item.photo) {
    const img = el('img', 'photo');
    img.src = `/photos/${encodeURIComponent(item.photo)}`;
    img.alt = '';
    img.loading = 'lazy';
    img.onerror = () => { img.remove(); s.prepend(el('div', 'em', item.emoji || '🎁')); }; // missing file → emoji
    s.append(img);
  } else {
    s.append(el('div', 'em', item.emoji || '🎁'));
  }
  const cap = el('div', 'cap');
  String(item.caption || '').split('**').forEach((part, i) => cap.append(i % 2 ? el('b', '', part) : document.createTextNode(part)));
  s.append(cap, el('div', 'views', `▶ ${rand(1, 9.9).toFixed(1)}M views`), el('div', 'viral', 'VIRAL'));
  return s;
}

function initWall(container) {
  if (!container) return;
  const build = () => {
    const w = window.innerWidth;
    const cols = w < 560 ? 3 : w < 1000 ? 5 : 7;
    const cardH = ((w - 28) / cols) * (16 / 9);
    const rows = Math.ceil(window.innerHeight / cardH) + 1;
    container.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;
    const list = shuffle(typeof PHOTOS !== 'undefined' && PHOTOS.length ? PHOTOS : [{ caption: 'Secret Santa, **live na**! 🎁', emoji: '🎁' }]);
    const frag = document.createDocumentFragment();
    for (let i = 0; i < cols * rows; i++) frag.append(makeShort(list[i % list.length]));
    container.replaceChildren(frag);
  };
  build();
  let t;
  let lastW = window.innerWidth;
  window.addEventListener('resize', () => {
    clearTimeout(t);
    t = setTimeout(() => {
      if (Math.abs(window.innerWidth - lastW) < 40) return;
      lastW = window.innerWidth;
      build();
    }, 250);
  });
}

function initTicker() {
  const bar = el('div', 'breaking');
  bar.setAttribute('aria-hidden', 'true');
  const tag = el('div', 'tag');
  tag.append(el('i'), document.createTextNode('BREAKING'));
  const tick = el('div', 'tick');
  const track = el('div', 'ticker-track');
  const lines = typeof TICKER !== 'undefined' && TICKER.length ? TICKER : ['SECRET SANTA: PINOY EDITION 🎅'];
  for (const t of [...lines, ...lines]) track.append(el('span', '', `${t}   •`));
  tick.append(track);
  bar.append(tag, tick);
  document.body.prepend(bar);
}

function initDecor({ dim = false } = {}) {
  initTicker();
  initWall(document.getElementById('collage'));
  if (dim) document.getElementById('collage')?.style.setProperty('opacity', '0.45');
}

/** Three random funny relatives, e.g. ["kapatid ni Puto Bumbong", "tito ni Bibingka", ...] */
function fakeRelatives(n = 3) {
  const people = shuffle(RELATIVES);
  const rels = shuffle(RELATIONS);
  return Array.from({ length: n }, (_, i) => `${rels[i]} ${people[i]}`);
}

// ---------- confetti ----------
const CONFETTI_COLORS = ['#e10600', '#ffe600', '#ffffff', '#111111', '#00a650'];

function confetti(canvas, { count = 180, duration = 3200 } = {}) {
  if (!canvas || reduceMotion()) return;
  const ctx = canvas.getContext('2d');
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = window.innerWidth;
  const h = window.innerHeight;
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const parts = Array.from({ length: count }, () => ({
    x: w / 2 + (Math.random() - 0.5) * w * 0.3,
    y: h * 0.45,
    vx: (Math.random() - 0.5) * 16,
    vy: -Math.random() * 16 - 6,
    size: Math.random() * 8 + 5,
    rot: Math.random() * Math.PI,
    vr: (Math.random() - 0.5) * 0.3,
    color: pick(CONFETTI_COLORS),
  }));
  const start = performance.now();
  function frame(now) {
    const t = now - start;
    ctx.clearRect(0, 0, w, h);
    ctx.globalAlpha = Math.max(0, 1 - t / duration);
    for (const p of parts) {
      p.vy += 0.35;
      p.vx *= 0.99;
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vr;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
      ctx.restore();
    }
    if (t < duration) requestAnimationFrame(frame);
    else ctx.clearRect(0, 0, w, h);
  }
  requestAnimationFrame(frame);
}
