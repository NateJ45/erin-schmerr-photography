// Safe to edit by hand
// =============================================================================
// og-card-art.mjs - how the share card is drawn (2027-01-02)
// =============================================================================
// What a friend sees when somebody sends them a link: the site's direction, "Side by Side", as a
// card. The name and the page's words stand in a cream column, and two of Erin's photographs
// stand side by side beside it.
//
//   ┌───────────┬────────────┬────────────┐   1200 x 630
//   │ TATE      │            │            │   the column 334, each photograph 430,
//   │ FINE ART  │   photo    │   photo    │   the seam between them 6
//   │ PHOTO…    │            │            │
//   │           │            │            │   A site page: the name large, the page's words,
//   │ Sessions  │            │            │   the town in the pen face.
//   │ Cincinnati│            │            │   A story: the name small, the story's title large,
//   └───────────┴────────────┴────────────┘   its year in the pen face.
//
// A PHONE SHOWS IT ABOUT 290px WIDE, a quarter of its size. So the words are few and large, and
// nothing that has to be read is set under 40px. Some apps cut out the middle square: that
// square holds the first photograph whole, so the stronger picture goes first.
//
// With no photographs (GitHub's checks, a fresh copy of the repo, a picture that would not
// download) the same words stand alone on the cream, and that is a finished card too:
// public/og-default.png is drawn from it.
//
// PURE: words and pictures in, HTML out, and the same input always gives the same HTML, because
// scripts/build-og-cards.mjs keeps each card by a hash of it. So nothing runs inside the card:
// the type is sized here, from the letter widths below. og-card.mjs joins this to the pictures.
// =============================================================================

import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { OG_THEME } from '../og-theme.mjs';

const modules = resolve(dirname(fileURLToPath(import.meta.url)), '../../node_modules');

/** The card's measures, in px. */
export const CARD = { width: 1200, height: 630, photo: 430, seam: 6 };
const PAD = { top: 44, left: 40, right: 30 };
/** How wide the words may run inside the column. */
export const WORDS = CARD.width - CARD.photo * 2 - CARD.seam - PAD.left - PAD.right;

/** The pen script's green: --secondary-accent in src/styles/globals.css. */
const PEN = '#2F4A40';

/** A typeface from node_modules as a data: URI, so a card never depends on the machine's fonts. */
function face(family, file, weight = 400) {
  try {
    const data = readFileSync(resolve(modules, file)).toString('base64');
    return `@font-face{font-family:${family};font-weight:${weight};src:url(data:font/woff2;base64,${data}) format('woff2')}`;
  } catch {
    return ''; // the stack below still draws a card, in the machine's own serif
  }
}
const FACES = [
  face('CardTitle', '@fontsource/marcellus/files/marcellus-latin-400-normal.woff2'),
  face(
    'CardPen',
    '@fontsource/mrs-saint-delafield/files/mrs-saint-delafield-latin-400-normal.woff2',
  ),
  face(
    'CardName',
    '@fontsource-variable/big-shoulders-display/files/big-shoulders-display-latin-wght-normal.woff2',
    '100 900',
  ),
].join('');

const esc = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

// ---------------------------------------------------------------------------
// Sizing type without a browser
// ---------------------------------------------------------------------------

/** Letters that share a width, in hundredths of the type size, to one lookup. */
const widths = (groups) =>
  new Map(Object.entries(groups).flatMap(([w, chars]) => [...chars].map((c) => [c, Number(w)])));

// Measured in the browser, 2027-01-02. A letter that is not here counts as a wide one.
/** Marcellus, the titles. */
const TITLE_WIDTHS = widths({
  18: "'’‘",
  21: '.,',
  25: '!:;Jijl',
  27: 'I',
  30: ' 1()“”',
  32: 'f',
  35: '"s',
  38: 't',
  40: '-?r',
  44: '/',
  47: '5FLSz',
  49: '7Ekv',
  51: '3Pcy',
  54: '28aeéx',
  57: '469Bhnu',
  58: 'bgpq',
  60: 'RTdo',
  62: 'Y',
  66: 'KVZ',
  68: 'AC',
  71: 'DUX',
  74: 'GHNw',
  77: '&',
  81: '0OQ',
  88: 'm',
  102: 'MW',
});
/** Big Shoulders Display at 800, the name. */
const NAME_WIDTHS = widths({
  22: " 'I",
  38: '-EFJLTZ',
  44: '7ABPRSUXY',
  47: '02345689CDGHKOQV',
  51: 'N',
  58: '&',
  71: 'MW',
});
/**
 * The lines of the name as it is today, measured in the browser: how long the line is, and how
 * far its ink reaches (an E leaves air on its right). Another name is estimated.
 */
const MEASURED = {
  TATE: [1.508, 1.486],
  'FINE ART': [2.972, 2.978],
  PHOTOGRAPHY: [4.846, 4.838],
};

const em = (text, table) => [...text].reduce((n, c) => n + (table.get(c) ?? 60), 0) / 100;

/** The title's words. A title never opens with a lone "A": it stays beside the next word. */
const unitsOf = (title) =>
  title
    .trim()
    .replace(/^(an?)\s+/i, '$1\u00a0')
    .split(/ +/);

const SPACE = em(' ', TITLE_WIDTHS);
/** A word's width, with two in a hundred to spare. */
const unitWidth = (unit) => em(unit.replace(/\u00a0/g, ' '), TITLE_WIDTHS) * 1.02;

/** How many lines the title takes at a size, filled the way a browser fills them. */
function lineCount(units, size) {
  const room = WORDS / size;
  let lines = 1;
  let used = 0;
  for (const unit of units) {
    const w = unitWidth(unit);
    const next = used ? used + SPACE + w : w;
    if (used && next > room) {
      lines += 1;
      used = w;
    } else used = next;
  }
  return lines;
}

const LINE = 1.08;

/**
 * The title's size: as large as its longest word and the height left for it allow.
 * @param {string} title
 * @param {number} height the room there is, in px
 */
export function titleSize(title, height) {
  const units = unitsOf(title);
  const longest = Math.max(...units.map(unitWidth));
  for (let size = 60; size > 30; size -= 1) {
    const fits = longest * size <= WORDS;
    if (fits && lineCount(units, size) * size * LINE <= height) return size;
  }
  return 30;
}

/** A line in the pen face: as large as the column allows, up to 96px. Its last stroke runs on. */
const penSize = (text) => Math.min(96, Math.floor(WORDS / (Math.max(text.length, 1) * 0.31)));

// ---------------------------------------------------------------------------
// The pieces
// ---------------------------------------------------------------------------

/** The name on its lines: the first word, the words between, the last one. */
export function nameLines(name) {
  const words = name.trim().toUpperCase().split(/\s+/);
  if (words.length < 3) return words;
  return [words[0], words.slice(1, -1).join(' '), words.at(-1)];
}

const CAPS = 0.8125; // how tall a capital stands, of the type size
/** A straight stem starts a little way in from the letter's edge; a T or an A does not. */
const inset = (line) => (/^[BDEFHIKLMNPRU]/.test(line) ? 0.031 : 0);

/** The name as a block: every line set to the same width, the way a poster sets it. */
export function nameBlock(name, width) {
  const gap = width * 0.045;
  let y = 0;
  const lines = nameLines(name).map((line) => {
    const [long, ink] = MEASURED[line] ?? [em(line, NAME_WIDTHS), em(line, NAME_WIDTHS)];
    const size = width / (ink - inset(line));
    y += CAPS * size + (y ? gap : 0);
    const x = -inset(line) * size;
    return `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" font-size="${size.toFixed(1)}" textLength="${(long * size).toFixed(1)}">${esc(line)}</text>`;
  });
  return {
    height: y,
    svg: `<svg class="name" width="${width}" height="${Math.ceil(y)}" viewBox="0 0 ${width} ${Math.ceil(y)}" role="img" aria-label="${esc(name)}">${lines.join('')}</svg>`,
  };
}

// will-change gives the words a layer of their own, which is smoothed in grey: on a Windows
// screen the letters would otherwise carry its orange and blue edges into the picture.
const CSS = `
*{margin:0;padding:0;box-sizing:border-box}
body{width:${CARD.width}px;height:${CARD.height}px;overflow:hidden;background:${OG_THEME.bg};color:${OG_THEME.accent}}
.card{display:flex;height:${CARD.height}px}
.words,.card--words{will-change:transform;text-rendering:geometricPrecision}
.words{flex:1;min-width:0;display:flex;flex-direction:column;justify-content:space-between;padding:${PAD.top}px ${PAD.right}px 0 ${PAD.left}px}
.name{display:block;overflow:visible;fill:currentColor;font-family:CardName,Impact,sans-serif;font-weight:800}
.title{font-family:CardTitle,${OG_THEME.fontDisplay};font-weight:400;line-height:${LINE};text-wrap:balance;padding-bottom:36px}
.pen{font-family:CardPen,cursive;color:${PEN};line-height:1;white-space:nowrap;margin-top:-16px;padding-bottom:14px}
.pair{display:flex;gap:${CARD.seam}px}
.pair img{display:block;height:${CARD.height}px;object-fit:cover}
.card--words{flex-direction:column;align-items:center;justify-content:center;text-align:center}
.card--words .title{margin-top:44px;padding:0;max-width:760px}`;

/**
 * The card's HTML.
 *
 * @param {object} card
 * @param {string} card.name the business's name
 * @param {string} [card.title] the page's words, or the story's title
 * @param {string} [card.pen] one short line in the pen face: a year, a town
 * @param {string[]} [card.photos] one or two pictures, as data: URIs, already cut to size
 * @param {boolean} [card.story] the name small and the title large
 */
export function drawCard({ name, title = '', pen = '', photos = [], story = false }) {
  const words = title.trim();
  const glued = esc(unitsOf(words).join(' '));
  const html = (body) =>
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><style>${FACES}${CSS}</style></head><body>${body}</body></html>`;

  if (photos.length === 0) {
    return html(
      `<div class="card card--words">${nameBlock(name, 330).svg}${
        words
          ? `<p class="title" style="font-size:${words.length > 30 ? 42 : 54}px">${glued}</p>`
          : ''
      }</div>`,
    );
  }

  const mark = nameBlock(name, story ? 170 : WORDS);
  const penPx = pen ? penSize(pen) : 0;
  // What the name, the pen line and the space around them leave for the title.
  const room = CARD.height - PAD.top - mark.height - 40 - 36 - penPx;
  const page =
    (words
      ? `<p class="title" style="font-size:${titleSize(words, Math.max(room, 60))}px">${glued}</p>`
      : '') + (pen ? `<p class="pen" style="font-size:${penPx}px">${esc(pen)}</p>` : '');
  const wide = photos.length === 1 ? CARD.photo * 2 + CARD.seam : CARD.photo;
  const pair = photos
    .slice(0, 2)
    .map((src) => `<img src="${esc(src)}" width="${wide}" height="${CARD.height}" alt="">`)
    .join('');
  return html(
    `<div class="card"><div class="words">${mark.svg}<div>${page}</div></div><div class="pair">${pair}</div></div>`,
  );
}
