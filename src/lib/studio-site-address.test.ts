// The Studio's "see it on the website" links (src/sanity/urls.ts): never a fixed localhost.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { site } from '../data/site.ts';

delete process.env.SANITY_STUDIO_PREVIEW_URL;
delete process.env.PUBLIC_SITE_URL;
const g = globalThis as { window?: unknown };
// Read once when the module loads, so each case loads its own copy.
const load = (copy: string): Promise<typeof import('../sanity/urls.ts')> =>
  import(`../sanity/urls.ts?${copy}`);

test('in a browser, links use the address the Studio was opened on', async () => {
  g.window = { location: { origin: 'https://studio.example' } };
  const { urlForDoc } = await load('browser');
  delete g.window;
  assert.equal(
    urlForDoc('page', { slug: { current: 'sessions' } }),
    'https://studio.example/sessions',
  );
});

test('with no browser, links use the address of the public pages', async () => {
  assert.equal((await load('node')).SITE_URL_FOR_PREVIEW, site.url);
});

test('an override wins', async () => {
  process.env.PUBLIC_SITE_URL = 'https://other.example';
  const { SITE_URL_FOR_PREVIEW } = await load('override');
  delete process.env.PUBLIC_SITE_URL;
  assert.equal(SITE_URL_FOR_PREVIEW, 'https://other.example');
});
