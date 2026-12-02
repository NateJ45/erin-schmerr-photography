// Draws the site wordmark as outlined SVG paths (src/assets/logo-light.svg and
// logo-dark.svg) and the favicon from Big Shoulders Display, so it renders in the brand
// face even as an <img>, where web fonts never load. Re-run after a name or face change:
//   node scripts/build-wordmark.mjs "Tate" "Fine Art Photography"
// The name became Tate Fine Art Photography on 2026-11-18 (her business name). Since
// direction E (2026-12-02, "Side by Side") the mark is STACKED: the name in Big Shoulders
// Display 900 capitals over the rest in 700 capitals, tracked open (Wordmark.astro draws
// the same thing as live text in the header and footer).
//
// How: Big Shoulders Display ships as a variable woff2 (weight), which opentype.js
// cannot read. scripts/lib/woff2-instance.mjs gives the outlines at one weight, and
// headless Chromium (Playwright, already a dev dependency) lays the words out with the
// same file, so the spacing carries the font's own kerning plus the tracking. Each glyph
// is then placed at the pen position Chromium measured.
import { readFileSync, writeFileSync } from 'node:fs';
import { chromium } from 'playwright';
import { openInstance } from './lib/woff2-instance.mjs';

const [name = 'Tate', sub = 'Fine Art Photography'] = process.argv.slice(2);
const FILE =
  'node_modules/@fontsource-variable/big-shoulders-display/files/big-shoulders-display-latin-wght-normal.woff2';
const heavy = openInstance(FILE, { wght: 900 });
const bold = openInstance(FILE, { wght: 700 });
const NAME = name.toUpperCase();
const SUB = sub.toUpperCase();
const SUB_TRACK = 0.12; // em, as Wordmark.astro

/** Pen x of every character of `text`, in ems, as Chromium shapes it (kerning on). */
async function penPositions(page, text, wght, track) {
  const uri = 'data:font/woff2;base64,' + readFileSync(FILE).toString('base64');
  return page.evaluate(
    async ({ uri, text, wght, track }) => {
      const face = new FontFace('Probe', `url(${uri})`, { weight: '100 900' });
      await face.load();
      document.fonts.add(face);
      const el = document.createElement('span');
      el.style.cssText = `font: ${wght} 1000px Probe; letter-spacing: ${track}em; font-kerning: normal; font-variant-ligatures: none; white-space: pre; position: absolute; left: 0; top: 0;`;
      el.textContent = text;
      document.body.replaceChildren(el);
      const node = el.firstChild;
      const range = document.createRange();
      const xs = [];
      for (let i = 0; i < text.length; i++) {
        range.setStart(node, i);
        range.setEnd(node, i + 1);
        xs.push(range.getBoundingClientRect().left / 1000);
      }
      document.fonts.delete(face);
      return xs;
    },
    { uri, text, wght, track },
  );
}

/** One SVG path for `text`, each glyph at Chromium's pen position. */
function textPath(font, text, xs, x0, baseline, size) {
  const scale = size / font.unitsPerEm;
  return [...text]
    .map((ch, i) => {
      const g = font.glyphForCodePoint(ch.codePointAt(0));
      if (!g.path.commands.length) return '';
      return g.path
        .scale(scale, -scale)
        .translate(x0 + xs[i] * size, baseline)
        .toSVG();
    })
    .join('');
}
/** Bounding box of an SVG path's points (good enough for a padded viewBox). */
function box(font, text, xs, x0, baseline, size) {
  const scale = size / font.unitsPerEm;
  let x1 = Infinity,
    y1 = Infinity,
    x2 = -Infinity,
    y2 = -Infinity;
  [...text].forEach((ch, i) => {
    const b = font.glyphForCodePoint(ch.codePointAt(0)).path.bbox;
    if (!Number.isFinite(b.minX)) return;
    const gx = x0 + xs[i] * size;
    x1 = Math.min(x1, gx + b.minX * scale);
    x2 = Math.max(x2, gx + b.maxX * scale);
    y1 = Math.min(y1, baseline - b.maxY * scale);
    y2 = Math.max(y2, baseline - b.minY * scale);
  });
  return { x1, y1, x2, y2 };
}

const browser = await chromium.launch();
const page = await browser.newPage();
const nameXs = await penPositions(page, NAME, 900, 0.01);
const subXs = await penPositions(page, SUB, 700, SUB_TRACK);
await browser.close();

// Stacked: the name, then the rest at half its size, a little under it (Wordmark.astro:
// line-height .86, sub at .5em with .35em above).
const NAME_SIZE = 44;
const SUB_SIZE = 22;
const nameBox = box(heavy, NAME, nameXs, 0, NAME_SIZE, NAME_SIZE);
const subBaseline = nameBox.y2 + 0.35 * NAME_SIZE * 0.5 + SUB_SIZE * 0.72;
const subBox = box(bold, SUB, subXs, 0, subBaseline, SUB_SIZE);
const nameD = textPath(heavy, NAME, nameXs, 0, NAME_SIZE, NAME_SIZE);
const subD = textPath(bold, SUB, subXs, 0, subBaseline, SUB_SIZE);

const round = (d) => d.replace(/-?\d+\.\d+/g, (n) => String(Math.round(Number(n) * 100) / 100));
const pad = 2;
const x0 = Math.floor(Math.min(nameBox.x1, subBox.x1)) - pad;
const y0 = Math.floor(Math.min(nameBox.y1, subBox.y1)) - pad;
const w = Math.ceil(Math.max(nameBox.x2, subBox.x2)) + pad - x0;
const h = Math.ceil(Math.max(nameBox.y2, subBox.y2)) + pad - y0;
const label = `${name} ${sub}`.trim();

for (const [file, ink, soft] of [
  ['src/assets/logo-light.svg', '#2A2420', '#2A2420'],
  ['src/assets/logo-dark.svg', '#FFFFFF', '#FFFFFF'],
]) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x0} ${y0} ${w} ${h}" role="img" aria-label="${label}">
  <path fill="${ink}" d="${round(nameD)}"/>
  <path fill="${soft}" d="${round(subD)}"/>
</svg>
`;
  writeFileSync(file, svg);
  console.log(`wrote ${file} (${w}x${h})`);
}

// The favicon (also the Studio's mark): the name's first letter in Big Shoulders 900,
// cream on the sage panel's ink. `npm run favicon` builds the PNG set from it.
{
  const size = 64;
  const mark = heavy;
  const g = mark.glyphForCodePoint((NAME.trim()[0] || 'T').codePointAt(0));
  const glyphSize = 52;
  const s = glyphSize / mark.unitsPerEm;
  const b = g.path.bbox;
  const gw = (b.maxX - b.minX) * s;
  const gh = (b.maxY - b.minY) * s;
  const x = (size - gw) / 2 - b.minX * s;
  const y = (size - gh) / 2 + b.maxY * s;
  const d = round(g.path.scale(s, -s).translate(x, y).toSVG());
  writeFileSync(
    'public/favicon.svg',
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}">
  <rect width="${size}" height="${size}" fill="#2F4A40"/>
  <path fill="#F1E9DD" d="${d}"/>
</svg>
`,
  );
  console.log('wrote public/favicon.svg');
}
