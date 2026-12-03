// scaffold-file: stories
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { byDecade, pairUp, plateNo, storyPen, streamRows } from './magazine.ts';

// A photo of a given shape: the ratio is read from the asset id, as photoRatio() does.
const photo = (n: number, w: number, h: number) => ({
  _key: `p${n}`,
  alt: `Photo ${n}`,
  asset: { _id: `image-abc${n}-${w}x${h}-jpg` },
});
const tall = (n: number) => photo(n, 800, 1000);
const wide = (n: number) => photo(n, 1500, 1000);

describe('pairUp', () => {
  it('splits into rows of two, an odd one alone at the end', () => {
    assert.deepEqual(pairUp([1, 2, 3, 4, 5]), [[1, 2], [3, 4], [5]]);
    assert.deepEqual(pairUp([]), []);
  });
});

describe('storyPen', () => {
  it('is the year the story was made', () => {
    assert.equal(storyPen({ title: "A '60s look", date: '2025-03-29' }), '2025');
  });
  it('falls back to the decade the look comes from, then to nothing', () => {
    assert.equal(storyPen({ title: "A '60s look" }), 'the 1960s');
    assert.equal(storyPen({ title: 'Mint' }), '');
  });
});

describe('streamRows', () => {
  it('sets two portraits side by side and anything wide on its own', () => {
    const rows = streamRows([tall(1), tall(2), wide(3), tall(4), tall(5)], 3);
    assert.deepEqual(
      rows.map((r) => r.plates.map((p) => p.no)),
      [[3, 4], [5], [6, 7]],
    );
  });
  it('gives a portrait with no partner a row of its own', () => {
    const rows = streamRows([tall(1), wide(2), tall(3)]);
    assert.deepEqual(
      rows.map((r) => r.plates.length),
      [1, 1, 1],
    );
  });
  it('is empty with no photos', () => {
    assert.deepEqual(streamRows([]), []);
  });
});

describe('byDecade', () => {
  it('groups oldest first, undated last, keeping order inside a decade', () => {
    const groups = byDecade([
      { id: 'a', decade: 1960 },
      { id: 'b', decade: null },
      { id: 'c', decade: 1950 },
      { id: 'd', decade: 1960 },
    ]);
    assert.deepEqual(
      groups.map((g) => [g.decade, g.items.map((i) => i.id)]),
      [
        [1950, ['c']],
        [1960, ['a', 'd']],
        [null, ['b']],
      ],
    );
  });
});

describe('plateNo', () => {
  it('pads to two digits', () => {
    assert.equal(plateNo(3), '03');
    assert.equal(plateNo(12), '12');
  });
});
