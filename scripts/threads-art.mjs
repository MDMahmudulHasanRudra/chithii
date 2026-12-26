// The still "threads of light" pictures behind the dark panels: every conversation is a thread, and the threads
// run together. Same world as the live hero (public/js/threads.js), drawn here once so the panels cost no script.
// Run `npm run art` after changing a colour or a composition; it writes public/art/*.webp.
import { mkdirSync } from 'node:fs';
import sharp from 'sharp';

const NIGHT = '#072b24', TEAL = '#0b3d33', GLOW = '#14705d';
const MINT = '#8ff0d2', GOLD = '#f6d58a', SKY = '#6cc6f5', CORAL = '#ff8fa8', GREEN = '#5fe08c';

// A small seeded generator, so a run always gives the same picture.
const seeded = (a) => () => {
  a = (a + 0x6d2b79f5) | 0;
  let t = Math.imul(a ^ (a >>> 15), 1 | a);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

// One bundle: n threads leave `from` in nearly the same direction and open out over the segment `to`..`to2`.
function bundle(rnd, { from, to, to2, bend, bend2, n, color, spread = 6, width = 1.3, alpha = 0.55 }) {
  let defs = '', lines = '', dots = '';
  for (let i = 0; i < n; i++) {
    const k = (i + rnd()) / n, j = (rnd() - 0.5) * 2;
    const a = [from[0] + j * spread, from[1] + (rnd() - 0.5) * spread];
    const d = [to[0] + (to2[0] - to[0]) * k, to[1] + (to2[1] - to[1]) * k];
    const b = [bend[0] + j * 26, bend[1] + (k - 0.5) * 60];
    const c = [bend2[0] + (d[0] - bend2[0]) * (0.35 + rnd() * 0.25), bend2[1] + (d[1] - bend2[1]) * (0.35 + rnd() * 0.25)];
    const id = `g${Math.floor(rnd() * 1e9)}`;
    const o = alpha * (0.25 + rnd() * 0.9);
    defs += `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${a[0]}" y1="${a[1]}" x2="${d[0]}" y2="${d[1]}"><stop offset="0" stop-color="#fff" stop-opacity="${o}"/><stop offset=".22" stop-color="${color}" stop-opacity="${o}"/><stop offset="1" stop-color="${color}" stop-opacity="${o * 0.1}"/></linearGradient>`;
    lines += `<path d="M${a} C${b} ${c} ${d}" stroke="url(#${id})" stroke-width="${width * (0.5 + rnd())}"/>`;
    if (rnd() < 0.3) {
      const t = 0.3 + rnd() * 0.65, u = 1 - t;
      const p = [0, 1].map((m) => u ** 3 * a[m] + 3 * u * u * t * b[m] + 3 * u * t * t * c[m] + t ** 3 * d[m]);
      dots += `<circle cx="${p[0]}" cy="${p[1]}" r="${0.8 + rnd() ** 3 * 3.4}" fill="${rnd() < 0.5 ? '#fff' : color}" opacity="${0.35 + rnd() * 0.6}"/>`;
    }
  }
  return { defs, body: `<g fill="none" stroke-linecap="round">${lines}</g>${dots}` };
}

async function draw(name, w, h, glow, bundles, seed) {
  const rnd = seeded(seed);
  const parts = bundles.map((b) => bundle(rnd, b));
  const fibres = await sharp(Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><defs>${parts.map((p) => p.defs).join('')}</defs><rect width="100%" height="100%" fill="#000"/>${parts.map((p) => p.body).join('')}</svg>`,
  )).png().toBuffer();
  const ground = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><defs><linearGradient id="a" x2="0" y2="1"><stop stop-color="${NIGHT}"/><stop offset="1" stop-color="${TEAL}"/></linearGradient><radialGradient id="b" gradientUnits="userSpaceOnUse" cx="${glow[0]}" cy="${glow[1]}" r="${glow[2]}"><stop stop-color="${GLOW}" stop-opacity=".8"/><stop offset="1" stop-color="${GLOW}" stop-opacity="0"/></radialGradient></defs><rect width="100%" height="100%" fill="url(#a)"/><rect width="100%" height="100%" fill="url(#b)"/></svg>`,
  );
  const soft = await sharp(fibres).blur(5).toBuffer();
  const wide = await sharp(fibres).blur(26).toBuffer();
  await sharp(ground)
    .composite([{ input: wide, blend: 'screen' }, { input: soft, blend: 'screen' }, { input: fibres, blend: 'screen' }])
    .webp({ quality: 72, effort: 6 })
    .toFile(`public/art/${name}.webp`);
}

mkdirSync('public/art', { recursive: true });
await Promise.all([
  // One bright knot opening upwards: answers leaving the AI.
  draw('threads-ai', 1200, 900, [1150, 820, 700], [
    { from: [1260, 700], bend: [900, 640], bend2: [620, 420], to: [-60, -80], to2: [-60, 760], n: 190, color: MINT },
    { from: [1260, 700], bend: [980, 700], bend2: [800, 500], to: [200, -60], to2: [1100, -60], n: 90, color: GOLD },
  ], 11),
  // Two bundles crossing: the order and the payment meeting.
  draw('threads-commerce', 1200, 900, [260, 860, 720], [
    { from: [-60, 760], bend: [260, 700], bend2: [560, 420], to: [1260, -120], to2: [1260, 620], n: 170, color: CORAL },
    { from: [-60, 760], bend: [220, 640], bend2: [420, 380], to: [300, -60], to2: [1260, -60], n: 120, color: GOLD },
  ], 23),
  // A low sweep, calm, for the charts.
  draw('threads-reports', 1200, 900, [600, 980, 760], [
    { from: [-60, 860], bend: [340, 860], bend2: [700, 700], to: [1260, 40], to2: [1260, 820], n: 170, color: SKY },
    { from: [-60, 860], bend: [420, 900], bend2: [800, 760], to: [1260, 300], to2: [1260, 940], n: 90, color: MINT },
  ], 37),
  // The closing band: the five channel colours rising from one point, on the right; the words stand on the left.
  draw('threads-close', 2000, 800, [1100, 900, 900],
    [GREEN, MINT, SKY, CORAL, GOLD].map((color, i) => ({
      from: [980, 880], bend: [1120, 760], bend2: [1330 + i * 50, 480 + i * 50], to: [1060 + i * 240, -80 + Math.max(0, i - 3) * 90], to2: [1300 + i * 210, -80 + Math.max(0, i - 2) * 190], n: 70, color, alpha: 0.5,
    })), 51),
  // The story's ground: quiet edges, empty in the middle where the words and the window stand.
  draw('threads-story', 2000, 1200, [1420, 1240, 1000], [
    { from: [2080, 1180], bend: [1600, 1180], bend2: [1000, 1120], to: [-80, 860], to2: [-80, 1240], n: 130, color: MINT, alpha: 0.3 },
    { from: [2080, 1180], bend: [1960, 900], bend2: [1900, 500], to: [1300, -80], to2: [2080, -80], n: 110, color: GOLD, alpha: 0.26 },
  ], 77),
  // The five channel colours into one point: behind the shared inbox.
  draw('threads-inbox', 1200, 900, [1100, 800, 760],
    [GREEN, SKY, CORAL, GOLD, MINT].map((color, i) => ({
      from: [1260, 780], bend: [960, 760 - i * 8], bend2: [560, 560 - (4 - i) * 70], to: [-60, -160 + i * 190], to2: [-60, 40 + i * 190], n: 60, color, alpha: 0.5,
    })), 91),
  // Page heads: the light rises on the right, the words stand on the left. One picture, a few colourings.
  ...Object.entries({
    page: [MINT, GOLD, 101], pricing: [GOLD, MINT, 113], whatsapp: [GREEN, MINT, 127], messenger: [SKY, '#7f9dff', 131], instagram: [CORAL, GOLD, 139],
  }).map(([name, [a, b, seed]]) => draw(`threads-head-${name}`, 2000, 900, [1850, 820, 1000], [
    { from: [2080, 760], bend: [1760, 700], bend2: [1500, 380], to: [860, -80], to2: [1720, -80], n: 170, color: a, alpha: 0.5 },
    { from: [2080, 760], bend: [1900, 640], bend2: [1840, 300], to: [1720, -80], to2: [2300, -80], n: 80, color: b, alpha: 0.5 },
    { from: [2080, 760], bend: [1640, 860], bend2: [1000, 900], to: [-80, 820], to2: [-80, 1120], n: 90, color: a, alpha: 0.26 },
  ], seed)),
]);
