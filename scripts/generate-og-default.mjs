// Foundation, edit with care
// Generates public/og-default.png, the share picture for a page that has no card of its own (the
// Studio's sign-in page, or a build with no browser to draw with). It is the site's card without
// photographs (lib/og-card-art.mjs), because this file is committed and Erin's photographs never
// are. Run it with `npm run og`.

import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { writeFileSync } from 'node:fs';
import { drawCard } from './lib/og-card-art.mjs';
import { renderOgHtml, closeRenderer } from './lib/render-og.mjs';
import { OG_THEME } from './og-theme.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, '..');

// apply-brand rewrites these two by regex: keep their shape.
const card = {
  wordmark: 'Tate Fine Art Photography',
  tagline: ['Fine-art portraits, Cincinnati and West Chester, Ohio.'],
};
const html = drawCard({ name: card.wordmark, title: card.tagline.join(' ') });
const outPath = resolve(root, 'public/og-default.png');
writeFileSync(outPath, await renderOgHtml(html, { type: 'png', theme: OG_THEME }));
const result = { outPath, width: 1200, height: 630 };

// Not optional: the renderer holds one chromium open for the whole run and
// the process cannot exit until it is closed. See render-og.mjs.
await closeRenderer();

console.log(`OG default written: ${result.outPath} (${result.width}x${result.height})`);
