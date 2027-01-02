// Foundation, edit with care
// Generates public/og-default.png — the fallback OG image used when a page
// doesn't have its own /og/<slug>.png yet. Run via `npm run og`.

import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { writeFileSync } from 'node:fs';
import { ogCardHtml, renderOgHtml, closeRenderer } from './lib/render-og.mjs';
import { OG_THEME } from './og-theme.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, '..');

const card = {
  wordmark: 'Tate Fine Art Photography',
  tagline: ['Fine-art portraits, Cincinnati and West Chester, Ohio.'],
  theme: OG_THEME,
};
const outPath = resolve(root, 'public/og-default.png');
writeFileSync(
  outPath,
  await renderOgHtml(ogCardHtml(card), { type: 'png', theme: OG_THEME }),
);
const result = { outPath, width: 1200, height: 630 };

// Not optional: the renderer holds one chromium open for the whole run and
// the process cannot exit until it is closed. See render-og.mjs.
await closeRenderer();

console.log(`OG default written: ${result.outPath} (${result.width}x${result.height})`);
