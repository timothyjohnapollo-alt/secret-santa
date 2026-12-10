// The whole backend: one Netlify Function. Data is saved in Netlify Blobs (built into Netlify).
import { getStore } from '@netlify/blobs';
import { randomInt, createHash, timingSafeEqual } from 'node:crypto';

const KEY = 'state';
const TEST_EMAIL = 'test@test.com';
const TEST_NAMES = [
  'TEST Bibingka', 'TEST Puto Bumbong', 'TEST Leche Flan', 'TEST Queso de Bola', 'TEST Lechon',
  'TEST Hamon', 'TEST Ensaymada', 'TEST Turon', 'TEST Halo-Halo', 'TEST Pancit',
  'TEST Lumpia', 'TEST Taho', 'TEST Polvoron', 'TEST Buko Pie', 'TEST Biko',
  'TEST Suman', 'TEST Kutsinta', 'TEST Palitaw', 'TEST Ube Jam', 'TEST Sapin-Sapin',
];

class HttpError extends Error {
  constructor(status, message) { super(message); this.status = status; }
}

const store = () => globalThis.__TEST_STORE__ ?? getStore({ name: 'secret-santa', consistency: 'strong' });
const fresh = () => ({ phase: 'open', drawnAt: null, people: [] });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function read() {
  return (await store().get(KEY, { type: 'json', consistency: 'strong' })) ?? fresh();
}

// Safe read-modify-write: if two requests collide, one retries. No lost updates.
async function update(change) {
  for (let attempt = 0; attempt < 10; attempt++) {
    const s = store();
    const current = await s.getWithMetadata(KEY, { type: 'json', consistency: 'strong' });
    const data = current?.data ?? fresh();
    const result = change(data);
    const write = current
      ? await s.setJSON(KEY, data, { onlyIfMatch: current.etag })
      : await s.setJSON(KEY, data, { onlyIfNew: true });
    if (write.modified) return result;
    await sleep(40 + Math.random() * 160);
  }
  throw new HttpError(503, 'Ang daming sabay-sabay! 😅 Subukan ulit.');
}

// ---------- helpers ----------
const json = (status, body) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
  });

const cleanName = (v) =>
  typeof v === 'string' ? v.normalize('NFC').trim().replace(/\s+/g, ' ') : '';
const validName = (v) => v.length >= 2 && v.length <= 30 && /^[\p{L}\p{N}][\p{L}\p{N} _.'-]*$/u.test(v);
const cleanEmail = (v) => (typeof v === 'string' ? v.trim().toLowerCase() : '');
const validEmail = (v) => v.length <= 254 && /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(v);
const same = (a, b) => a.toLowerCase() === b.toLowerCase();
const id = () => crypto.randomUUID();

function isAdmin(req) {
  const real = process.env.ADMIN_PASSWORD;
  if (!real) throw new HttpError(500, 'ADMIN_PASSWORD is not set in Netlify → Site configuration → Environment variables.');
  const given = req.headers.get('x-admin-password') || '';
  const h = (s) => createHash('sha256').update(s).digest();
  return timingSafeEqual(h(given), h(real));
}

function shuffleInto(people) {
  // Random order (crypto-secure), then everyone gives to the next person in a loop.
  // => nobody gets themselves, everyone gives once and receives once.
  const order = [...people];
  for (let i = order.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [order[i], order[j]] = [order[j], order[i]];
  }
  order.forEach((p, i) => { p.givesTo = order[(i + 1) % order.length].id; });
}

function undoDraw(data) {
  data.phase = 'open';
  data.drawnAt = null;
  for (const p of data.people) {
    p.givesTo = null;
    p.revealedAt = null;
    p.fails = 0;
    p.locked = false;
  }
}

function addPerson(data, codename, email, test = false) {
  if (data.phase !== 'open') throw new HttpError(409, 'Nasa huli ang pagsisisi! 😭 Na-shuffle na, sarado na ang registration. Kausapin si Admin.');
  if (data.people.some((p) => same(p.codename, codename))) throw new HttpError(409, 'Gagi, may naka-claim na ng codename na yan! 😂 Pili ka ng iba.');
  if (!test && data.people.some((p) => !p.test && p.email === email)) throw new HttpError(409, 'Edi wow, registered ka na pala! 👏 Isang entry lang per tao.');
  const person = { id: id(), codename, email, test, createdAt: new Date().toISOString(), givesTo: null, revealedAt: null, fails: 0, locked: false };
  data.people.push(person);
  return person;
}

// ---------- actions ----------
const PUBLIC = {
  async status() {
    const d = await read();
    return { phase: d.phase, drawnAt: d.drawnAt, count: d.people.length };
  },

  async join(body) {
    const codename = cleanName(body.codename);
    const email = cleanEmail(body.email);
    if (!validName(codename)) throw new HttpError(400, "Awit! 😩 Codename dapat 2–30 characters, letters/numbers/spaces lang.");
    if (!validEmail(email)) throw new HttpError(400, 'Hala, parang hindi email yan. 🤨 Pakicheck ulit.');
    return update((d) => ({ codename: addPerson(d, codename, email).codename }));
  },

  async reveal(body) {
    const codename = cleanName(body.codename);
    const email = cleanEmail(body.email);
    const WRONG = new HttpError(401, 'Awit! 😩 Hindi ka namin kilala. Mali ang codename o email — check mo ulit.');
    if (!codename || !email) throw WRONG;
    return update((d) => {
      if (d.phase !== 'drawn') throw new HttpError(409, 'Chill ka lang! 😅 Hindi pa nag-shuffle si Admin. Balik ka mamaya.');
      const me = d.people.find((p) => same(p.codename, codename));
      if (!me) throw WRONG;
      if (me.locked) throw new HttpError(423, 'Naku, na-lock ka dahil sa sobrang daming maling try. 🔒 Kausapin si Admin.');
      if (me.email !== email) {
        me.fails = (me.fails || 0) + 1;
        if (me.fails >= 5) me.locked = true;
        return { __error: WRONG }; // save the failed attempt, then report the error
      }
      const partner = d.people.find((p) => p.id === me.givesTo);
      const firstReveal = !me.revealedAt;
      me.revealedAt ??= new Date().toISOString();
      me.fails = 0;
      return { partner: partner.codename, firstReveal };
    }).then((r) => {
      if (r.__error) throw r.__error;
      return r;
    });
  },
};

const ADMIN = {
  async list() {
    const d = await read();
    const byId = new Map(d.people.map((p) => [p.id, p]));
    return {
      phase: d.phase,
      drawnAt: d.drawnAt,
      people: d.people.map((p) => ({ ...p, givesToName: byId.get(p.givesTo)?.codename ?? null })),
    };
  },
  async add(body) {
    const codename = cleanName(body.codename);
    const email = cleanEmail(body.email);
    if (!validName(codename)) throw new HttpError(400, 'Codename must be 2–30 letters/numbers/spaces.');
    if (!validEmail(email)) throw new HttpError(400, 'Enter a valid email.');
    return update((d) => { addPerson(d, codename, email); return { ok: true }; });
  },
  async remove(body) {
    return update((d) => {
      if (d.phase !== 'open') throw new HttpError(409, 'Undo the shuffle first.');
      d.people = d.people.filter((p) => p.id !== body.id);
      return { ok: true };
    });
  },
  async shuffle() {
    return update((d) => {
      if (d.phase !== 'open') throw new HttpError(409, 'Already shuffled. Undo first.');
      if (d.people.length < 3) throw new HttpError(409, 'Need at least 3 people to shuffle.');
      shuffleInto(d.people);
      d.phase = 'drawn';
      d.drawnAt = new Date().toISOString();
      return { ok: true, count: d.people.length };
    });
  },
  async undo() {
    return update((d) => { undoDraw(d); return { ok: true }; });
  },
  async wipe() {
    return update((d) => { Object.assign(d, fresh()); return { ok: true }; });
  },
  async unlock(body) {
    return update((d) => {
      const p = d.people.find((x) => x.id === body.id);
      if (p) { p.locked = false; p.fails = 0; }
      return { ok: true };
    });
  },
  async addTest(body) {
    const n = Math.min(20, Math.max(1, Number(body.count) || 5));
    return update((d) => {
      if (d.phase !== 'open') throw new HttpError(409, 'Undo the shuffle first.');
      let added = 0;
      for (const name of TEST_NAMES) {
        if (added >= n) break;
        if (d.people.some((p) => same(p.codename, name))) continue;
        addPerson(d, name, TEST_EMAIL, true);
        added++;
      }
      return { ok: true, added };
    });
  },
  async clearTest() {
    return update((d) => {
      const before = d.people.length;
      if (!d.people.some((p) => p.test)) return { ok: true, removed: 0 };
      if (d.phase === 'drawn') undoDraw(d);
      d.people = d.people.filter((p) => !p.test);
      return { ok: true, removed: before - d.people.length };
    });
  },
};

// ---------- entry point ----------
export default async (req) => {
  try {
    if (req.method !== 'POST') throw new HttpError(405, 'POST only');
    const origin = req.headers.get('origin');
    if (origin && new URL(origin).host !== new URL(req.url).host) throw new HttpError(403, 'Bawal yan.');

    let body;
    try { body = await req.json(); } catch { throw new HttpError(400, 'Bad request'); }
    if (!body || typeof body.action !== 'string') throw new HttpError(400, 'Bad request');

    if (Object.hasOwn(PUBLIC, body.action)) return json(200, await PUBLIC[body.action](body));

    if (Object.hasOwn(ADMIN, body.action)) {
      if (!isAdmin(req)) {
        await sleep(800); // slows down password guessing
        throw new HttpError(401, 'Wrong admin password.');
      }
      return json(200, await ADMIN[body.action](body));
    }
    throw new HttpError(400, 'Unknown action');
  } catch (e) {
    if (e instanceof HttpError) return json(e.status, { error: e.message });
    console.error(e);
    return json(500, { error: 'Ay, may sumabog sa server! 💥 Subukan ulit.' });
  }
};

export const config = { path: '/api' };
