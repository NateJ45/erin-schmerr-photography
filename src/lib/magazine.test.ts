// scaffold-file: stories
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  byDecade,
  decadeDoors,
  leadStories,
  pairUp,
  plateNo,
  storyCredits,
  storyPen,
  streamRows,
} from './magazine.ts';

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

describe('leadStories', () => {
  const shape = (count: number) =>
    leadStories(count)
      .map((lead) => (lead ? 'L' : 's'))
      .join('');
  it('is one large story, then four small ones, and again', () => {
    assert.equal(shape(16), 'LssssLssssLssssL');
    assert.equal(shape(10), 'LssssLssss');
  });
  it('never leaves a row of four with a hole', () => {
    assert.equal(shape(17), 'LssssLssssLssssLL');
    assert.equal(shape(8), 'LssssLLL');
    assert.equal(shape(9), 'Lssssssss');
  });
  it('shows the first few all large', () => {
    assert.equal(shape(4), 'LLLL');
    assert.equal(shape(0), '');
  });
});

describe('decadeDoors', () => {
  const photo = (storySlug: string, decade: number | null, isCover = false) => ({
    storySlug,
    decade,
    isCover,
  });
  it('is one door a decade: its count, and the cover of its last story', () => {
    const third = photo('halloween', 1950);
    const lookInside = photo('look', 1960);
    const doors = decadeDoors([
      photo('halloween', 1950, true),
      photo('halloween', 1950),
      third,
      photo('sleepy-hollow', 2020, true),
      photo('undated', null, true),
      photo('pink', 1960, true),
      photo('look', 1960, true),
      lookInside,
      photo('alley', 2020, true),
    ]);
    assert.deepEqual(
      doors.map((d) => [d.name, d.href, d.count, d.photo.storySlug, d.photo.isCover]),
      [
        ['1950s', '/archive/#archive-1950', 3, 'halloween', false],
        ['1960s', '/archive/#archive-1960', 3, 'look', false],
        ['2020s', '/archive/#archive-2020', 2, 'alley', true],
      ],
    );
    // The first story's first two photographs and the next four covers stand right below.
    assert.equal(doors[0].photo, third);
    assert.equal(doors[1].photo, lookInside);
  });
  it('is empty when there is nothing to choose between', () => {
    assert.deepEqual(decadeDoors([photo('a', 1960, true), photo('b', null, true)]), []);
    assert.deepEqual(decadeDoors([]), []);
  });
  it('draws the only photo there is, cover or not', () => {
    const doors = decadeDoors([photo('a', 1960, true), photo('b', 1970, true)]);
    assert.deepEqual(
      doors.map((d) => d.photo.storySlug),
      ['a', 'b'],
    );
  });
});

describe('storyCredits', () => {
  const ada = { name: 'ada.models', role: 'Model', instagram: 'ada.models' };
  const ben = { name: 'Ben Ruiz', role: 'Model', instagram: '@benruiz' };
  const house = { name: 'Elm House', role: 'Location', url: 'https://elmhouse.test/' };

  it('says a role once, with everybody who had it, and writes a handle as one', () => {
    assert.deepEqual(storyCredits([ada, ben], null).people, [
      {
        role: 'Model',
        names: [
          { text: '@ada.models', href: 'https://www.instagram.com/ada.models/' },
          { text: 'Ben Ruiz', href: 'https://www.instagram.com/benruiz/' },
        ],
      },
    ]);
  });

  it('names a credited venue once: as the place, with its link', () => {
    const { people, place } = storyCredits([ada, house], 'Elm House, Cincinnati');
    assert.deepEqual(
      people.map((p) => p.role),
      ['Model'],
    );
    assert.deepEqual(place, { text: 'Elm House, Cincinnati', href: 'https://elmhouse.test/' });
  });

  it('keeps a venue that is not the place, and leaves out a credit with no name', () => {
    const { people, place } = storyCredits([house, { role: 'Hair' }], 'Lindner Park');
    assert.deepEqual(people, [
      { role: 'Location', names: [{ text: 'Elm House', href: 'https://elmhouse.test/' }] },
    ]);
    assert.deepEqual(place, { text: 'Lindner Park', href: null });
  });

  it('has nothing to say about a story with no credits and no place', () => {
    assert.deepEqual(storyCredits(null, undefined), { people: [], place: null });
  });
});

describe('plateNo', () => {
  it('pads to two digits', () => {
    assert.equal(plateNo(3), '03');
    assert.equal(plateNo(12), '12');
  });
});
