// The preview shell (PreviewLayout) is deliberately not BaseLayout, so the two lists of site
// stylesheets are typed twice. When they drifted, Erin's live preview drew the header as bare,
// run-together links (2026-12-18). This gate keeps the preview's list equal to the public one.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const styles = (file: string) =>
  [
    ...readFileSync(new URL(`../layouts/${file}`, import.meta.url), 'utf8').matchAll(
      /^import '@\/styles\/([\w-]+\.css)';/gm,
    ),
  ].map((m) => m[1]);

test('the preview loads the same site stylesheets as the public pages, in the same order', () => {
  const site = styles('BaseLayout.astro').filter((f) => f !== 'print.css');
  assert.ok(site.includes('globals.css') && site.length > 1, 'BaseLayout imports were not found');
  assert.deepEqual(styles('PreviewLayout.astro'), site);
});
