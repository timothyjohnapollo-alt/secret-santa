// Decorations: fake FB meme-page posts, stickers, slang ticker, neon lights, snow + confetti.
// All original text/emoji/CSS — no copyrighted meme images.

const WORDS = [
  'edi wow 👏', 'sana all 🥺', 'awit 😩', 'gagi 😂', 'nasa huli ang pagsisisi 😭',
  'petmalu 🔥', 'lodi 🙌', 'werpa 💪', 'charot 💅', 'beke nemen 🥺', 'ang sakit sa bangs 😩',
  'pak ganern ✨', 'boom panes 💥', 'amaccana accla', 'keratin?! 😳', 'birthday ko? 🎂',
  'walang himala! 🙏', 'OA! 😤', "ok na 'to 👌", 'thank you beyoncé 🙏', 'shookt 😱',
  'ikaw na! 👑', 'walang forever 💔', 'petsa de peligro 💸', 'may nanalo na! 🏆',
];

// [page name, avatar emoji, avatar color, post text, image line 1, face, image line 2, image bg]
const POSTS = [
  ['Pinoy Memes Daily', '😂', '#ffd400', 'pag tinanong kung bakit wala ka pang regalo:', 'BAKIT KASALANAN KO?', '😭', 'PARANG KASALANAN KO', '#8b5cff'],
  ['Tita Memes PH', '💅', '#ff3ea5', 'nung binuksan mo yung regalo mo', 'MUG NA NAMAN?', '😳', 'KERATIN?!', '#ff2e4d'],
  ['Kanto Memes', '🍻', '#c6ff00', 'pag may bumati sa\'yo sa christmas party', 'CHRISTMAS, NEW YEAR…', '🎂', 'BIRTHDAY KO?', '#3d7bff'],
  ['Pinoy Memes Daily', '😂', '#ffd400', 'yung ka-opisina mong ginaya yung regalo mo', "YOU'RE NOTHING BUT A", '💅', 'SECOND-RATE TRYING HARD COPYCAT!', '#0c0a14'],
  ['Noche Buena Updates', '🍖', '#00e07a', 'umaasang airpods ang matatanggap', 'WALANG HIMALA!', '🙏', 'ANG HIMALA AY NASA PUSO', '#8b5cff'],
  ['Tita Memes PH', '💅', '#ff3ea5', 'budget ₱500, pero ₱300 lang regalo mo', 'SO SINONG', '🤔', 'MAG-AADJUST?', '#00a86b'],
  ['Kanto Memes', '🍻', '#c6ff00', 'si ninong tuwing disyembre', 'HIDE AND SEEK', '🙈', 'CHAMPION 🏆', '#ff2e4d'],
  ['Noche Buena Updates', '🍖', '#00e07a', 'inaanak na may dalang QR code', 'NINONG, GCASH NA LANG', '📱', 'WALANG LUSOT', '#3d7bff'],
  ['Pinoy Memes Daily', '😂', '#ffd400', 'yung regalo mo sa exchange gift', "OK NA 'TO", '👌', '(TUMBLER ULIT)', '#0c0a14'],
  ['Tita Memes PH', '💅', '#ff3ea5', 'hiniwa yung regalo…', 'EVERYTHING IS CAKE', '🎂', 'PATI YUNG REGALO?!', '#ff3ea5'],
  ['Kanto Memes', '🍻', '#c6ff00', 'pag nabunot mo si boss', 'BEKE NEMEN', '🥺', 'PWEDENG PALIT?', '#8b5cff'],
  ['Noche Buena Updates', '🍖', '#00e07a', 'yung nag-spoil kung sino nabunot niya', 'OA!', '😤', 'BAWAL SPOILER', '#ff2e4d'],
  ['Pinoy Memes Daily', '😂', '#ffd400', 'pasko na naman…', 'WALA PA RING JOWA', '💔', 'WALANG FOREVER', '#3d7bff'],
  ['Tita Memes PH', '💅', '#ff3ea5', 'nanalo ka sa raffle', 'THANK YOU', '🙏', 'BEYONCÉ', '#00a86b'],
  ['Kanto Memes', '🍻', '#c6ff00', 'nakabili ka na ba ng regalo?', 'SER, TAPOS NA PO', '🛍️', 'NAKA-ADD TO CART PA LANG', '#0c0a14'],
  ['Noche Buena Updates', '🍖', '#00e07a', '13th month pay ko:', 'NANDITO NA SIYA', '💸', 'WALA NA SIYA', '#8b5cff'],
];

const TICKER = [
  '🎄 secret santa: pinoy edition', 'edi wow 👏', 'sana all 🥺', 'awit 😩', 'gagi 😂',
  'nasa huli ang pagsisisi 😭', 'keratin?!', 'birthday ko?', 'bakit kasalanan ko?', 'walang himala!',
  'so sinong mag-aadjust?', 'beke nemen', 'petmalu lodi', 'charot 💅', 'pak ganern', 'may nanalo na! 🏆',
];

const EMOJIS = ['🎄', '🎁', '✨', '🎅', '😂', '😭', '💖', '🍖', '🧀', '🔥', '⭐', '🥳'];
const COLORS = ['c-red', 'c-green', 'c-gold', 'c-white', 'c-pink', 'c-purple'];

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

function makePost([page, avatar, avColor, text, top, face, bottom, bg]) {
  const post = el('div', 'sticker sticker--post');
  const head = el('div', 'post-head');
  const av = el('div', 'post-avatar', avatar);
  av.style.background = avColor;
  const name = el('div', 'post-name', page);
  name.append(el('small', '', `${Math.floor(rand(1, 23))}h · 🌏`));
  head.append(av, name);
  const img = el('div', 'post-img');
  img.style.background = bg;
  img.append(document.createTextNode(top), el('span', 'face', face), document.createTextNode(bottom));
  const foot = el('div', 'post-foot');
  foot.append(
    el('span', '', `😆❤️ ${rand(1, 99).toFixed(1)}K`),
    el('span', '', `${Math.floor(rand(1, 9))}.${Math.floor(rand(0, 9))}K shares`),
  );
  post.append(head, el('div', 'post-text', text), img, foot);
  return post;
}

function makeSticker(kind, item) {
  const node = kind === 'post' ? makePost(item) : el('div', `sticker sticker--${kind}`, item);
  if (kind === 'word') node.classList.add(pick(COLORS));
  node.style.setProperty('--rot', `${rand(-12, 12).toFixed(1)}deg`);
  node.style.setProperty('--dx', `${rand(-18, 18).toFixed(0)}px`);
  node.style.setProperty('--dy', `${rand(-12, 12).toFixed(0)}px`);
  node.style.setProperty('--dur', `${rand(4, 8).toFixed(1)}s`);
  node.style.animationDelay = `${rand(-8, 0).toFixed(1)}s`;
  return node;
}

function initCollage(container) {
  if (!container) return;
  const build = () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const cell = w < 560 ? 160 : 250;
    const cols = Math.max(2, Math.ceil((w + 80) / cell));
    const rows = Math.max(3, Math.ceil((h + 80) / (cell * 0.95)));
    container.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;
    container.style.gridTemplateRows = `repeat(${rows}, 1fr)`;
    const words = shuffle(WORDS);
    const posts = shuffle(POSTS);
    let wi = 0;
    let pi = 0;
    const frag = document.createDocumentFragment();
    for (let i = 0; i < cols * rows; i++) {
      const roll = Math.random();
      if (roll < 0.45) frag.appendChild(makeSticker('post', posts[pi++ % posts.length]));
      else if (roll < 0.85) frag.appendChild(makeSticker('word', words[wi++ % words.length]));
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
      if (Math.abs(window.innerWidth - lastW) < 40) return;
      lastW = window.innerWidth;
      build();
    }, 250);
  });
}

function initTicker() {
  const bar = el('div', 'ticker');
  bar.setAttribute('aria-hidden', 'true');
  const track = el('div', 'ticker-track');
  const items = [...TICKER, ...TICKER]; // doubled for a seamless loop
  for (const t of items) track.append(el('span', '', `${t}  ✦`));
  bar.append(track);
  document.body.prepend(bar);
}

function initLights(container) {
  if (!container) return;
  const colors = ['#c6ff00', '#ff3ea5', '#3d7bff', '#ffd400', '#ff2e4d', '#8b5cff'];
  const count = Math.max(10, Math.floor(window.innerWidth / 45));
  const frag = document.createDocumentFragment();
  for (let i = 0; i < count; i++) {
    const b = el('span', 'bulb');
    b.style.setProperty('--c', colors[i % colors.length]);
    b.style.setProperty('--delay', `${(i % 2) * 0.45}s`);
    frag.appendChild(b);
  }
  container.replaceChildren(frag);
}

function initSnow(container, amount = 30) {
  if (!container || reduceMotion()) return;
  const flakes = ['❄', '✦', '✧', '•'];
  const n = window.innerWidth < 560 ? Math.round(amount / 2) : amount;
  const frag = document.createDocumentFragment();
  for (let i = 0; i < n; i++) {
    const f = el('span', 'flake', pick(flakes));
    f.style.left = `${rand(0, 100)}vw`;
    f.style.fontSize = `${rand(10, 22).toFixed(0)}px`;
    f.style.opacity = rand(0.4, 0.95).toFixed(2);
    f.style.animationDuration = `${rand(8, 18).toFixed(1)}s`;
    f.style.animationDelay = `${rand(-18, 0).toFixed(1)}s`;
    f.style.setProperty('--drift', `${rand(-80, 80).toFixed(0)}px`);
    frag.appendChild(f);
  }
  container.replaceChildren(frag);
}

function initDecor({ dim = false } = {}) {
  initTicker();
  initLights(document.getElementById('lights'));
  initCollage(document.getElementById('collage'));
  initSnow(document.getElementById('snow'), dim ? 14 : 30);
  if (dim) document.getElementById('collage')?.style.setProperty('opacity', '0.35');
}

// ---------- confetti ----------
const CONFETTI_COLORS = ['#c6ff00', '#ff3ea5', '#3d7bff', '#ffd400', '#ff2e4d', '#8b5cff', '#ffffff'];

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
    color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
    circle: Math.random() < 0.3,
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
      if (p.circle) {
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
