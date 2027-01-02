import test from 'node:test';
import assert from 'node:assert/strict';
import { cropOf, PICTURES, picturesIn, PLACES, specFor } from '../finish-pictures.mjs';
import { carryOut, changes, plan, read } from './page-edits.mjs';

const ref = (file) => ({ asset: { _type: 'reference', _ref: `image-${file}` } });
const MINT = '22b99d3287efdaee00673fe3380909d8f8d4188a-1440x1440-jpg';

test('every file is named once and in full', () => {
  const files = PICTURES.map(([file]) => file);
  assert.equal(new Set(files).size, files.length);
  for (const f of files) assert.match(f, /^[0-9a-f]{40}-\d+x\d+-(jpg|png|webp)$/);
});

test('every focal point, with the circle round it, sits inside what the crop keeps', () => {
  for (const [file, crop, at] of PICTURES) {
    const c = cropOf(crop);
    assert.ok(c.left + c.right < 0.5 && c.top + c.bottom < 0.5, file);
    if (!at) continue;
    assert.ok(at[0] - 0.15 >= c.left && at[0] + 0.15 <= 1 - c.right, `${file}: across`);
    assert.ok(at[1] - 0.15 >= c.top && at[1] + 0.15 <= 1 - c.bottom, `${file}: down`);
  }
});

test('every picture put on a page is described', () => {
  for (const [id, edits] of Object.entries(PLACES)) {
    for (const [, , next] of edits) {
      for (const [, image] of picturesIn(next ?? {})) assert.ok(image.alt?.length > 10, id);
    }
  }
});

const story = {
  _id: 'some-story',
  _type: 'story',
  cover: { _type: 'image', ...ref(MINT) },
  photos: [
    { _key: 'a', _type: 'image', ...ref(MINT), hotspot: { x: 0.1, y: 0.1 } },
    { _key: 'b', _type: 'image', ...ref('0'.repeat(40) + '-10x10-jpg') },
  ],
};

test('a picture is cropped wherever it is used, and a focal point she set is kept', () => {
  const next = carryOut(story, specFor(story));
  assert.equal(next.cover.crop.left, 0.1695);
  assert.equal(next.cover.hotspot.x, 0.577);
  assert.equal(next.photos[0].crop.left, 0.1695);
  assert.deepEqual(next.photos[0].hotspot, { x: 0.1, y: 0.1 });
  assert.equal(next.photos[1].crop, undefined);
  assert.equal(specFor(next), null);
});

const page = {
  _id: 'page-sessions',
  _type: 'page',
  pageBuilder: [
    { _key: 'sx-opening', photo: ref('e0c046975e7e174417e8ed258b05be5b6b339efe-1080x1350-jpg') },
    {
      _key: 'sx-offers',
      offers: [
        {
          _key: 'offer-family',
          photo: ref('fa85188661d64790efd4db36c1d36a0f3afe29b1-1080x1350-jpg'),
        },
        { _key: 'offer-portrait', photo: ref(MINT) },
      ],
    },
  ],
};

test('a place takes the better picture, and one she has changed is left alone', () => {
  const p = plan(page, specFor(page));
  const next = carryOut(page, specFor(page));
  assert.match(read(next, ['pageBuilder', 'sx-opening', 'photo']).value.asset._ref, /^image-a65e/);
  const offers = ['pageBuilder', 'sx-offers', 'offers'];
  assert.equal('photo' in read(next, [...offers, 'offer-family']).value, false);
  assert.match(read(next, [...offers, 'offer-portrait', 'photo']).value.asset._ref, /^image-22b99/);
  assert.ok(p.skipped.some((s) => s.includes('offer-portrait')));
  assert.equal(changes(plan(next, specFor(next))), 0);
});
