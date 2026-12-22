// Generates every Chithii logo file, the favicons, the app icons and the Open Graph image.
// The mark is drawn here (a chat bubble whose face is an envelope flap: a message that is also a
// letter, চিঠি); the wordmark and the OG text are Manrope, outlined to paths with fontkit, so no
// output depends on an installed font. Run with `npm run brand` after changing anything below, then
// commit the output (logo/*.svg masters and public/).
import * as fontkit from 'fontkit';
import sharp from 'sharp';
import { mkdir, writeFile } from 'node:fs/promises';

const INK = '#0c2f28'; // teal ink
const PAPER = '#f8faf8';
const NIGHT_DEEP = '#072b24'; // footer ground
const MUTED = '#2f6358';
// The logo's own colours: a deep teal bubble with a white flap, and a darker teal wordmark.
const LOGO = '#0d7c66';
const LOGO_WORD = '#0b3d33';
const WHITE = '#ffffff';

// ---- The mark, on a 64-unit grid --------------------------------------------------------------
const BUBBLE =
  'M16 7H48A12 12 0 0 1 60 19V37A12 12 0 0 1 48 49H27L14 58.5L16.5 49H16A12 12 0 0 1 4 37V19A12 12 0 0 1 16 7Z';
const FLAP = 'M15 18L32 31L49 18';
const mark = (bubble, flap) =>
  `<path fill="${bubble}" d="${BUBBLE}"/><path fill="none" stroke="${flap}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" d="${FLAP}"/>`;
const svg = (w, h, body, viewBox = `0 0 ${w} ${h}`) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="${viewBox}">${body}</svg>`;

// ---- Manrope outlines ---------------------------------------------------------------------------
const manrope = fontkit.openSync('node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2');
/** One line of text as an SVG path: `y` is the baseline, `tracking` in em. Returns the path and its ink box. */
function text(str, { size, weight, tracking = 0, x = 0, y = 0, fill }) {
  const font = manrope.getVariation({ wght: weight });
  const run = font.layout(str);
  const s = size / font.unitsPerEm;
  let pen = 0;
  const d = [];
  run.glyphs.forEach((g, i) => {
    const p = run.positions[i];
    d.push(g.path.scale(s, -s).translate(x + (pen + p.xOffset) * s, y - p.yOffset * s).toSVG());
    pen += p.xAdvance + (i < run.glyphs.length - 1 ? tracking * font.unitsPerEm : 0);
  });
  const b = run.bbox;
  return {
    path: `<path fill="${fill}" d="${d.join('')}"/>`,
    width: pen * s,
    top: y - b.maxY * s, // ink top (ascenders)
    bottom: y - b.minY * s,
  };
}

// ---- Logo lockup: mark + "chithii" ------------------------------------------------------------
// The word is 52/64 of the mark, 14 units after it, its ink (ascender to baseline) centred on the
// bubble's body (y 7–49), not on the tail.
const lockup = (bubble, flap, word) => {
  const probe = text('chithii', { size: 52, weight: 650, tracking: -0.045, fill: word });
  const inkH = probe.bottom - probe.top;
  const baseline = 28 + inkH / 2 - (probe.bottom - 0); // shift so the ink centre sits at y 28
  const t = text('chithii', { size: 52, weight: 650, tracking: -0.045, x: 78, y: baseline, fill: word });
  const w = Math.ceil(78 + t.width + 2);
  return { w, h: 64, body: mark(bubble, flap) + t.path };
};

await mkdir('public/brand', { recursive: true });
await mkdir('logo', { recursive: true });

const dark = lockup(LOGO, WHITE, LOGO_WORD);
const light = lockup(PAPER, NIGHT_DEEP, PAPER);
const darkSvg = svg(dark.w, dark.h, dark.body);
const lightSvg = svg(light.w, light.h, light.body);
const markSvg = svg(64, 64, mark(LOGO, WHITE));
await writeFile('logo/chithii-logo.svg', darkSvg + '\n');
await writeFile('logo/chithii-logo-light.svg', lightSvg + '\n');
await writeFile('logo/chithii-mark.svg', markSvg + '\n');
await writeFile('public/brand/chithii-logo.svg', darkSvg);
await writeFile('public/brand/chithii-logo-light.svg', lightSvg);
await writeFile('public/brand/chithii-mark.svg', markSvg);

// PNG and WebP copies (the admin portal and anything that cannot take SVG), 96 px tall.
for (const [name, s] of [['chithii-logo', darkSvg], ['chithii-logo-light', lightSvg]]) {
  const img = sharp(Buffer.from(s), { density: 72 * (96 / 64) * 2 }).resize({ height: 96 });
  await img.clone().png({ compressionLevel: 9 }).toFile(`public/brand/${name}.png`);
  await img.clone().webp({ quality: 92, alphaQuality: 100 }).toFile(`public/brand/${name}.webp`);
}

// ---- Icons ------------------------------------------------------------------------------------
const render = (s, size) => sharp(Buffer.from(s), { density: Math.max(72, (72 * size) / 32) }).resize(size, size).png({ compressionLevel: 9 }).toBuffer();
// The mark alone, centred on its 64 grid (ink spans y 7–58.5, so move it down 0.75).
const markOnly = svg(64, 64, `<g transform="translate(0 0.75)">${mark(LOGO, WHITE)}</g>`);
// Home-screen tiles: a white bubble on teal, full bleed (iOS and Android round the corners).
const tile = (pad) => {
  const k = (1 - 2 * pad);
  return svg(64, 64, `<rect width="64" height="64" fill="${LOGO}"/><g transform="translate(${32 - 32 * k} ${32 - 32 * k + 0.75 * k}) scale(${k})">${mark(WHITE, LOGO)}</g>`);
};

await writeFile('public/brand/chithii-mark.png', await render(markOnly, 512));
await writeFile('public/apple-touch-icon.png', await render(tile(0.17), 180));
await writeFile('public/icon-192.png', await render(tile(0.2), 192));
await writeFile('public/icon-512.png', await render(tile(0.2), 512));

// Favicons: the bubble itself, no tile, with a thin paper outline so it still reads on dark tabs.
const halo = svg(
  64,
  64,
  `<g transform="translate(0 0.75)"><path d="${BUBBLE}" fill="${PAPER}" stroke="${PAPER}" stroke-width="6" stroke-linejoin="round"/>${mark(LOGO, WHITE)}</g>`,
);
const favPng = (size) => render(halo, size);
await writeFile('public/favicon-16x16.png', await favPng(16));
await writeFile('public/favicon-32x32.png', await favPng(32));
await writeFile('public/favicon-48x48.png', await favPng(48));

// favicon.ico with 16, 32 and 48 px PNG images (what /favicon.ico requests and Windows use).
const icoSizes = [16, 32, 48];
const icoImages = await Promise.all(icoSizes.map(favPng));
const icoHeader = Buffer.alloc(6 + 16 * icoSizes.length);
icoHeader.writeUInt16LE(0, 0); // reserved
icoHeader.writeUInt16LE(1, 2); // type: icon
icoHeader.writeUInt16LE(icoSizes.length, 4); // count
let icoOffset = icoHeader.length;
icoSizes.forEach((size, i) => {
  const e = 6 + 16 * i;
  icoHeader.writeUInt8(size, e); // width
  icoHeader.writeUInt8(size, e + 1); // height
  icoHeader.writeUInt8(0, e + 2); // palette
  icoHeader.writeUInt8(0, e + 3); // reserved
  icoHeader.writeUInt16LE(1, e + 4); // planes
  icoHeader.writeUInt16LE(32, e + 6); // bpp
  icoHeader.writeUInt32LE(icoImages[i].length, e + 8); // size
  icoHeader.writeUInt32LE(icoOffset, e + 12); // offset
  icoOffset += icoImages[i].length;
});
await writeFile('public/favicon.ico', Buffer.concat([icoHeader, ...icoImages]));

// Web app manifest: name, colours and the home-screen icons.
await writeFile(
  'public/site.webmanifest',
  JSON.stringify(
    {
      name: 'Chithii',
      short_name: 'Chithii',
      icons: [
        { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
        { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
      ],
      theme_color: PAPER,
      background_color: PAPER,
      display: 'browser',
      start_url: '/',
    },
    null,
    2,
  ) + '\n',
);

// ---- Open Graph image 1200×630: the logo and the promise on letter paper ------------------------
const ogLogo = `<g transform="translate(96 88) scale(1.25)">${dark.body}</g>`;
const l1 = text('Every conversation. Every team.', { size: 60, weight: 500, tracking: -0.035, x: 96, y: 352, fill: INK });
const l2 = text('Every channel. One place.', { size: 60, weight: 500, tracking: -0.035, x: 96, y: 428, fill: INK });
const l3 = text('WhatsApp · Messenger · Instagram · Telegram · Website chat', { size: 26, weight: 500, x: 96, y: 528, fill: MUTED });
const og = svg(
  1200,
  630,
  `<rect width="1200" height="630" fill="${PAPER}"/><rect y="606" width="1200" height="24" fill="${LOGO}"/>${ogLogo}${l1.path}${l2.path}${l3.path}`,
);
await sharp(Buffer.from(og)).png({ compressionLevel: 9 }).toFile('public/og-image.png');

console.log(`Brand assets written: logo ${dark.w}×${dark.h} (64-unit mark), icons, favicons, og-image.`);
