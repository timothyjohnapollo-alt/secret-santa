// Decorations (meme collage, lights, snow) + confetti. Plain script, no build needed.
// Original meme-style decorations — all text/emoji/CSS, no copyrighted images.

const WORDS = [
  'EDI WOW 👏', 'AWIT 😩', 'SANA ALL 🥺🎁', 'GAGI 😂', 'NASA HULI ANG PAGSISISI 😭',
  'CHAROT! 💅', 'MARITES ALERT 👀☕', 'PETMALU 🔥', 'LODI 🙌', 'BAWAL KJ 🚫',
  'JOSE MARI CHAN SEASON NA 🎶', 'BER MONTHS NA! 🎄', 'SHEESH 🥶', 'ANYARE?! 😳',
  'HAHAHA DEADMA 💀', 'NO TO SPOILERS 🤐', 'PUTO BUMBONG SUPREMACY 💜', 'ARAT NA! 🏃',
];

const MEMES = [
  ['BUDGET: ₱500 LANG', '😏', 'AKO: ₱499.75 + RESIBO'],
  ['NUNG NALAMAN MO', '😱', 'SI BOSS NABUNOT MO'],
  ['"SINO NABUNOT MO?"', '🤐', 'AKO: SECRET, MARITES'],
  ['MONITO MONITA THEME:', '😑', 'SOMETHING SOFT… UNAN ULIT'],
  ['13TH MONTH PAY:', '💸', '*NAWALA AGAD*'],
  ['SI TITA SA NOCHE BUENA:', '🙃', '"KAILAN KA MAG-AASAWA?"'],
  ['TELESERYE MODE:', '😤', 'IBINUKING MO ANG MONITO KO?!'],
  ['NAG-WISHLIST AKO NG AIRPODS', '🥲', 'NAKUHA KO: TUMBLER'],
  ['PARTY NG OFFICE', '🕺', 'SI KUYA IT SA DANCE FLOOR'],
  ['DIET KO RAW', '🍗', 'NOCHE BUENA: HELLO'],
  ['WHEN SOMEONE SAYS', '🎶', '"SEPTEMBER PA LANG, PASKO NA"'],
  ['GIFT WRAPPING SKILLS:', '🫠', 'NEWSPAPER AT SCOTCH TAPE'],
];

const EMOJIS = ['🎄', '🎁', '⭐', '🎅', '❄️', '🔔', '🍖', '🧀', '🥳', '🎀'];
const COLORS = ['c-red', 'c-green', 'c-gold', 'c-white'];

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

function makeSticker(kind, item) {
  const el = document.createElement('div');
  el.className = `sticker sticker--${kind}`;
  el.style.setProperty('--rot', `${rand(-14, 14).toFixed(1)}deg`);
  el.style.setProperty('--dx', `${rand(-20, 20).toFixed(0)}px`);
  el.style.setProperty('--dy', `${rand(-14, 14).toFixed(0)}px`);
  el.style.setProperty('--dur', `${rand(4, 8).toFixed(1)}s`);
  el.style.animationDelay = `${rand(-8, 0).toFixed(1)}s`;

  if (kind === 'word') {
    el.classList.add(pick(COLORS));
    el.textContent = item;
  } else if (kind === 'meme') {
    const [top, face, bottom] = item;
    for (const [cls, text] of [['meme-top', top], ['meme-face', face], ['meme-bottom', bottom]]) {
      const part = document.createElement('div');
      part.className = cls;
      part.textContent = text;
      el.appendChild(part);
    }
  } else {
    el.textContent = item;
  }
  return el;
}

function initCollage(container) {
  if (!container) return;
  const build = () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const cell = w < 560 ? 150 : 230;
    const cols = Math.max(2, Math.ceil((w + 80) / cell));
    const rows = Math.max(3, Math.ceil((h + 80) / (cell * 0.78)));
    container.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;
    container.style.gridTemplateRows = `repeat(${rows}, 1fr)`;

    const words = shuffle(WORDS);
    const memes = shuffle(MEMES);
    let wi = 0;
    let mi = 0;
    const frag = document.createDocumentFragment();
    for (let i = 0; i < cols * rows; i++) {
      const roll = Math.random();
      if (roll < 0.4) frag.appendChild(makeSticker('word', words[wi++ % words.length]));
      else if (roll < 0.75) frag.appendChild(makeSticker('meme', memes[mi++ % memes.length]));
      else frag.appendChild(makeSticker('emoji', pick(EMOJIS)));
    }
    container.replaceChildren(frag);
  };
  build();
  let t;
  let lastW = window.innerWidth;
  window.addEventListener('resize', () => {
    clearTimeout(t);
    t = setTimeout(() => {
      // ignore mobile address-bar height jitter
      if (Math.abs(window.innerWidth - lastW) < 40) return;
      lastW = window.innerWidth;
      build();
    }, 250);
  });
}

function initLights(container) {
  if (!container) return;
  const colors = ['#ff3b3b', '#2ee86f', '#ffd23f', '#ffffff', '#3bb3ff'];
  const count = Math.max(10, Math.floor(window.innerWidth / 45));
  const frag = document.createDocumentFragment();
  for (let i = 0; i < count; i++) {
    const b = document.createElement('span');
    b.className = 'bulb';
    b.style.setProperty('--c', colors[i % colors.length]);
    b.style.setProperty('--delay', `${(i % 3) * 0.4}s`);
    frag.appendChild(b);
  }
  container.replaceChildren(frag);
}

function initSnow(container, amount = 36) {
  if (!container || reduceMotion()) return;
  const flakes = ['❄', '❅', '❆', '•'];
  const n = window.innerWidth < 560 ? Math.round(amount / 2) : amount;
  const frag = document.createDocumentFragment();
  for (let i = 0; i < n; i++) {
    const f = document.createElement('span');
    f.className = 'flake';
    f.textContent = pick(flakes);
    f.style.left = `${rand(0, 100)}vw`;
    f.style.fontSize = `${rand(10, 24).toFixed(0)}px`;
    f.style.opacity = rand(0.4, 0.95).toFixed(2);
    f.style.animationDuration = `${rand(8, 18).toFixed(1)}s`;
    f.style.animationDelay = `${rand(-18, 0).toFixed(1)}s`;
    f.style.setProperty('--drift', `${rand(-80, 80).toFixed(0)}px`);
    frag.appendChild(f);
  }
  container.replaceChildren(frag);
}

function initDecor({ dim = false } = {}) {
  initLights(document.getElementById('lights'));
  initCollage(document.getElementById('collage'));
  initSnow(document.getElementById('snow'), dim ? 18 : 36);
  if (dim) document.getElementById('collage')?.style.setProperty('opacity', '0.35');
}

// Tiny dependency-free confetti burst.
const CONFETTI_COLORS = ['#d62828', '#1b7a43', '#f5c518', '#ffffff', '#ff7aa2', '#3bb3ff'];

function confetti(canvas, { count = 180, duration = 3200 } = {}) {
  if (!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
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
    color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
    shape: Math.random() < 0.3 ? 'circle' : 'rect',
  }));

  const start = performance.now();
  function frame(now) {
    const t = now - start;
    ctx.clearRect(0, 0, w, h);
    const fade = Math.max(0, 1 - t / duration);
    for (const p of parts) {
      p.vy += 0.35;
      p.vx *= 0.99;
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vr;
      ctx.save();
      ctx.globalAlpha = fade;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      if (p.shape === 'circle') {
        ctx.beginPath();
        ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
      }
      ctx.restore();
    }
    if (t < duration) requestAnimationFrame(frame);
    else ctx.clearRect(0, 0, w, h);
  }
  requestAnimationFrame(frame);
}
