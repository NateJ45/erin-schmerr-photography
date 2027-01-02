// scaffold-file: press
// The printed pages' crops (scripts/finish-press.mjs): only on the picture they were measured on,
// and never over a crop that is already there.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PAGES, specFor } from '../finish-press.mjs';
import { carryOut, changes, plan } from './page-edits.mjs';

const ID = 'ig-publication-fienfh-2023';
const sheet = (ref, more = {}) => ({
  _id: ID,
  _type: 'publication',
  tearSheet: { _type: 'photo', alt: 'The cover', asset: { _ref: ref }, ...more },
});
const OURS = 'image-e5770d801f480b06cde2b727bb209bc96e3da3b3-1080x1350-jpg';

test('the margin goes, the picture and its words stay, and a second run changes nothing', () => {
  const doc = sheet(OURS);
  const next = carryOut(doc, specFor(doc));
  const { crop, ...rest } = next.tearSheet;
  assert.deepEqual(rest, doc.tearSheet);
  assert.equal(crop._type, 'sanity.imageCrop');
  assert.ok(1 - crop.left - crop.right > 0.5 && 1 - crop.top - crop.bottom > 0.5);
  assert.equal(changes(plan(next, specFor(next))), 0);
});

test('a picture she swapped, or cropped herself, is left alone', () => {
  assert.equal(specFor(sheet('image-abc-10x10-jpg')), null);
  const hers = sheet(OURS, {
    crop: { _type: 'sanity.imageCrop', top: 0.1, bottom: 0, left: 0, right: 0 },
  });
  assert.deepEqual(carryOut(hers, specFor(hers)), hers);
});

test('no other publication is touched, and every crop keeps most of its page', () => {
  assert.equal(specFor({ _id: 'ig-publication-hollyway-2023', tearSheet: {} }), null);
  assert.equal(specFor(null), null);
  for (const [, crop] of Object.values(PAGES)) {
    assert.ok((1 - crop.left - crop.right) * (1 - crop.top - crop.bottom) > 0.4);
  }
});
