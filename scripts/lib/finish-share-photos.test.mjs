// The share card's photographs (scripts/finish-share-photos.mjs): a first pair where there is
// none, three photographs centred, and nothing of hers changed.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PAIR, SECOND_PHOTOS, specFor } from '../finish-share-photos.mjs';
import { carryOut, changes, plan } from './page-edits.mjs';

const settings = (more = {}) => ({ _id: 'siteSettings', _type: 'siteSettings', ...more });
const story = (id, ref, more = {}) => ({
  _id: id,
  _type: 'story',
  photos: [
    { _key: SECOND_PHOTOS[id][0], _type: 'photo', alt: 'Hers', asset: { _ref: ref }, ...more },
    { _key: 'other', _type: 'photo', alt: 'Another', asset: { _ref: ref } },
  ],
});

test('the first pair goes in once, without an alt text the field does not have', () => {
  const next = carryOut(settings(), specFor(settings()));
  assert.deepEqual(Object.keys(next.sharePhotos), ['shareLeft', 'shareRight']);
  assert.ok(next.sharePhotos.shareLeft.asset._ref.startsWith('image-76d888be'));
  assert.ok(!JSON.stringify(next).includes('"alt"'));
  assert.ok(next.sharePhotos.shareLeft.crop.left > 0, 'the white bars stay cut off');
  assert.equal(changes(plan(next, specFor(next))), 0);
});

test('a pair she has chosen stays', () => {
  const hers = settings({
    sharePhotos: { shareLeft: { asset: { _ref: 'image-hers-10x10-jpg' } } },
  });
  assert.deepEqual(carryOut(hers, specFor(hers)), hers);
  assert.notDeepEqual(hers.sharePhotos, PAIR);
});

// scaffold: stories
test('each second photograph gets its one setting, and only on the picture it was made for', () => {
  for (const [id, [key, file, field, value]] of Object.entries(SECOND_PHOTOS)) {
    const doc = story(id, `image-${file}-1080x1350-jpg`);
    const next = carryOut(doc, specFor(doc));
    assert.deepEqual(next.photos[0][field], value);
    assert.deepEqual(next.photos[1], doc.photos[1]);
    assert.equal(next.photos[0]._key, key);
    assert.equal(changes(plan(next, specFor(next))), 0);
    assert.equal(specFor(story(id, 'image-swapped-10x10-jpg')), null);
    const hers = story(id, `image-${file}-1080x1350-jpg`, { [field]: { x: 0.9, top: 0.2 } });
    assert.deepEqual(carryOut(hers, specFor(hers)), hers);
  }
});
// scaffold:end

test('no other document is touched', () => {
  assert.equal(specFor({ _id: 'ig-story-mint', photos: [] }), null);
  assert.equal(specFor(null), null);
});
