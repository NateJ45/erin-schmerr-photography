// Safe to edit by hand
// =============================================================================
// The site's share card, as scripts/build-og-cards.mjs draws it (PORTS.md card 169)
// =============================================================================
// build-og-cards.mjs (PORTABLE) imports exactly three things from this file:
//
//   cardHtml({ title, kicker?, home?, mark? })  -> the card's HTML (hashed for the cache)
//   renderHtml(html, { home?, type, quality })  -> { buffer } (the drawn image)
//   closeCards()                                 -> close the shared browser, once
//
// This site's card is its own (2027-01-02): the name beside two of Erin's photographs, side by
// side. og-card-art.mjs draws it, og-card-photos.mjs fetches the photographs from Sanity, and
// this file joins the two and picks the words. The photographs are read once, when the build
// script loads this file, so `cardHtml` itself is instant and always gives the same answer.
//
//   title   the page's title. Home sends the Site settings tagline; the card takes its first
//           part ("Fine-art portraits") and sets the town under it in the pen face.
//   kicker  "Stories" marks a story, whose card shows the story's own photographs; "About" shows
//           the two that page opens with. Not drawn.
//   mark    the square icon from Site settings. Not used: the name is the mark here.
// =============================================================================

import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildSanityClient } from './build-sanity-client.mjs';
import { drawCard } from './og-card-art.mjs';
import { loadCards } from './og-card-photos.mjs';
import { closeRenderer, renderOgHtml } from './render-og.mjs';
import { OG_THEME } from '../og-theme.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');

const cards = await loadCards({
  client: buildSanityClient(root),
  dir: resolve(root, 'node_modules/.cache/og-cards/photos'),
});

/** The name the header shows: Site settings', else brand.config.json's. */
function siteName() {
  if (cards.site.name) return cards.site.name;
  try {
    return JSON.parse(readFileSync(resolve(root, 'brand/brand.config.json'), 'utf8')).name || '';
  } catch {
    return '';
  }
}
const NAME = siteName();

/** The card's HTML. The same request always gives the same HTML (and so the same hash). */
export function cardHtml(request) {
  const { title, home = false } = request;
  // scaffold: stories
  const story = request.kicker === 'Stories' ? cards.stories.get(title.trim()) : null;
  if (story) return drawCard({ name: NAME, title, ...story, story: true });
  // scaffold:end
  const { place, photos } = cards.site;
  // scaffold: about
  // "Meet Erin": Erin, or the words on their own, so nobody takes a model for her.
  if (request.kicker === 'About')
    return drawCard({ name: NAME, title, pen: place, photos: cards.about });
  // scaffold:end
  // A page's title says the main thing first: "The sitting guide: what to wear, how to prepare".
  // So does the tagline, and the pen line gives its town; without photographs it stands whole.
  const first = title.split(home ? /[,.]/ : ':')[0].trim();
  const words = home && photos.length === 0 ? title : first;
  return drawCard({ name: NAME, title: words, pen: place, photos });
}

/** Draw the HTML from cardHtml to an image buffer. */
export async function renderHtml(html, { type = 'png', quality = 86 } = {}) {
  return { buffer: await renderOgHtml(html, { type, quality, theme: OG_THEME }) };
}

/** Close the shared browser. Call once at the end, or the process never exits. */
export const closeCards = closeRenderer;
