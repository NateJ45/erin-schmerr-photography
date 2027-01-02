// The switch for the home's second opening (scripts/own-opening.mjs): on, off, and never over a
// pair she chose herself.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { OWN_PAIRS, specFor } from '../own-opening.mjs';
import { carryOut, changes, plan } from './page-edits.mjs';

const home = (pairs) => ({
  _id: 'homePage',
  pageBuilder: [
    { _key: 'home-hero', _type: 'pairedHero', line: 'The line', ...(pairs ? { pairs } : {}) },
    { _key: 'home-meet', _type: 'meetBand' },
  ],
});
const on = specFor(false)();
const back = specFor(true)();

test('on, then off again, and a second run of either changes nothing', () => {
  const hers = carryOut(home(), on);
  assert.deepEqual(hers, home(OWN_PAIRS));
  assert.equal(changes(plan(hers, on)), 0);
  const stock = carryOut(hers, back);
  assert.deepEqual(stock, home());
  assert.equal(changes(plan(stock, back)), 0);
});

test('a pair she has chosen or changed stays, both ways', () => {
  const chosen = home([{ _key: 'x', _type: 'photoPair', left: { asset: { _ref: 'image-hers' } } }]);
  const moved = home(OWN_PAIRS.toReversed());
  for (const doc of [chosen, moved]) {
    assert.deepEqual(carryOut(doc, on), doc);
    assert.deepEqual(carryOut(doc, back), doc);
  }
});

test('eight different photographs, each described for somebody who cannot see it', () => {
  const photos = OWN_PAIRS.flatMap(({ left, right }) => [left, right]);
  assert.equal(new Set(photos.map((p) => p.asset._ref)).size, 8);
  for (const { alt, hotspot } of photos) {
    assert.ok(alt.length > 20 && alt.length <= 160 && !/stand-in/i.test(alt), alt);
    assert.ok(hotspot, `${alt}: needs a focal point, a phone shows a narrow strip`);
  }
});
