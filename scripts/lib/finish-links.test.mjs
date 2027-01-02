// The stored menu and home links (scripts/finish-links.mjs): moved where they still say what we
// expect, left alone where she has chosen something else.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { specFor } from '../finish-links.mjs';
import { carryOut, changes, plan } from './page-edits.mjs';

const settings = (href) => ({
  _id: 'siteSettings',
  navItems: [
    { _key: 'nav-sessions', _type: 'navLink', label: 'Sessions', href },
    { _key: 'nav-about', _type: 'navLink', label: 'About', href: '/about/' },
  ],
});

test('the menu opens the Sessions page, on the page and on an open draft', () => {
  for (const _id of ['siteSettings', 'drafts.siteSettings']) {
    const doc = { ...settings('/#work'), _id };
    const next = carryOut(doc, specFor(doc));
    assert.equal(next.navItems[0].href, '/sessions/');
    assert.deepEqual(next.navItems[1], doc.navItems[1]);
    assert.equal(changes(plan(next, specFor(next))), 0, 'a second run changes nothing');
  }
});

test('a link she has changed is left alone and reported', () => {
  const doc = settings('/my-own-page/');
  const p = plan(doc, specFor(doc));
  assert.equal(changes(p), 0);
  assert.match(p.skipped[0], /my-own-page/);
});

test('no other document is touched', () => {
  assert.equal(specFor({ _id: 'aboutPage' }), null);
  assert.equal(specFor(null), null);
});
