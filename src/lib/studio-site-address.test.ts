// The Studio's "see it on the website" links (src/sanity/urls.ts): never localhost once built.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { site } from '../data/site.ts';
import { SITE_URL_FOR_PREVIEW, siteAddress, urlForDoc } from '../sanity/urls.ts';

const LIVE = 'https://example.org';

test('a built Studio with nothing set uses the address of the public pages', () => {
  assert.equal(siteAddress(undefined, false, LIVE), LIVE);
  assert.equal(siteAddress('', false, LIVE), LIVE);
});

test('the dev server links to itself, and an override wins', () => {
  assert.equal(siteAddress(undefined, true, LIVE), 'http://localhost:4321');
  assert.equal(siteAddress('https://other.example/', true, LIVE), 'https://other.example');
});

test(
  'outside the dev server, page links carry the site address',
  { skip: !!(process.env.SANITY_STUDIO_PREVIEW_URL || process.env.PUBLIC_SITE_URL) },
  () => {
    assert.equal(SITE_URL_FOR_PREVIEW, site.url);
    assert.equal(urlForDoc('page', { slug: { current: 'sessions' } }), `${site.url}/sessions`);
  },
);
