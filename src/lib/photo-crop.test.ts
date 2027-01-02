// A crop set in the Studio changes the photo's shape and moves its focal point.
import test from 'node:test';
import assert from 'node:assert/strict';
import { croppedSize, cropKeep, focalPoint, objectPosition } from './photo-crop.ts';
import { photoRatio } from './portfolio.ts';

/** A tall photo with white bars left and right, as Instagram pads it to a square. */
const BARS = { top: 0, bottom: 0, left: 1 / 6, right: 1 / 6 };

test('no crop keeps the whole photo', () => {
  assert.deepEqual(cropKeep(null), { across: 1, down: 1 });
  assert.deepEqual(croppedSize({ width: 1440, height: 1440 }, undefined), {
    width: 1440,
    height: 1440,
  });
});

test('a crop gives the photo its own shape back', () => {
  assert.deepEqual(croppedSize({ width: 1440, height: 1440 }, BARS), { width: 960, height: 1440 });
  const photo = { asset: { _id: 'image-abc-1440x1440-jpg' }, crop: BARS };
  assert.ok(Math.abs(photoRatio(photo) - 2 / 3) < 0.001);
});

test('a crop that keeps nothing is ignored', () => {
  assert.deepEqual(cropKeep({ left: 0.6, right: 0.5 }), { across: 1, down: 1 });
  assert.deepEqual(cropKeep({ top: 1.4 }), { across: 1, down: 1 });
});

test('the focal point is moved into the cropped photo', () => {
  const at = focalPoint({ x: 0.5, y: 0.25 }, BARS);
  assert.ok(at && Math.abs(at.x - 0.5) < 0.001 && at.y === 0.25);
  const left = focalPoint({ x: 1 / 6, y: 0.5 }, BARS);
  assert.ok(left && Math.abs(left.x) < 0.001);
  // A point inside a bar cannot be outside the photo.
  assert.equal(focalPoint({ x: 0.02, y: 0.5 }, BARS)?.x, 0);
});

test('object-position is written only when a focal point is set', () => {
  assert.equal(objectPosition(null, BARS), undefined);
  assert.equal(objectPosition({ x: 0.5 }, null), undefined);
  assert.equal(objectPosition({ x: 0.5, y: 0.3 }, null), '50.0% 30.0%');
});
