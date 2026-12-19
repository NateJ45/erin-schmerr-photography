// Safe to edit by hand
// The Studio's photographs: one entry per story, her crop kept, the website's order (studio-covers.ts).
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  coverLine,
  coversFrom,
  coverSrc,
  inSiteOrder,
  latestPair,
  miniBlock,
} from './studio-covers.ts';

const image = { url: 'https://cdn.example/a.jpg', width: 1000, height: 2000 };

describe('coversFrom', () => {
  const covers = coversFrom([
    { _id: 'a', title: 'Live one', _updatedAt: '2026-01-01', rank: '0|b:', image, photos: 1 },
    { _id: 'drafts.a', title: 'New words', _updatedAt: '2026-03-01', rank: '0|b:', photos: 3 },
    { _id: 'b', title: 'Second', _updatedAt: '2026-02-01', rank: '0|a:', date: '2025-06-01' },
    { _id: 'drafts.c', _updatedAt: '2026-04-01' },
  ]);
  it('draws a draft and its published copy as one', () => {
    assert.equal(covers.length, 3);
    const a = covers.find((c) => c.id === 'a');
    assert.equal(a?.title, 'New words');
    assert.equal(a?.state, 'changes');
    assert.equal(a?.image, null, "the draft's empty cover is shown as it is");
  });
  it('names a story that has no title, and calls it a draft', () => {
    const c = covers.find((x) => x.id === 'c');
    assert.equal(c?.title, 'Untitled');
    assert.equal(c?.state, 'draft');
  });
  it('pairs the two worked on last', () => {
    assert.deepEqual(
      latestPair(covers).map((c) => c.id),
      ['c', 'a'],
    );
  });
  it("keeps the website's order, with one not placed yet first", () => {
    assert.deepEqual(
      inSiteOrder(covers).map((c) => c.id),
      ['c', 'b', 'a'],
    );
  });
  it('says only what it knows under a cover', () => {
    assert.equal(coverLine(covers.find((c) => c.id === 'b')!), '2025');
    assert.equal(coverLine(covers.find((c) => c.id === 'a')!), '3 photos');
  });
});

describe('coverSrc', () => {
  it('asks for the size shown', () => {
    assert.equal(coverSrc(image, 400, 500), `${image.url}?w=400&h=500&fit=crop&auto=format`);
  });
  it('cuts inside her crop, around her focal point', () => {
    const src = coverSrc(
      {
        ...image,
        crop: { left: 0.1, right: 0.1, top: 0.2, bottom: 0.3 },
        hotspot: { x: 0.5, y: 0.45 },
      },
      400,
      500,
    );
    assert.match(src, /rect=100,400,800,1000/);
    assert.match(src, /fp-x=0\.500&fp-y=0\.500/);
  });
});

describe('miniBlock', () => {
  it("takes the draft's dates, and nothing when the home page has no block", () => {
    assert.equal(
      miniBlock([
        { _id: 'homePage', key: 'old' },
        { _id: 'drafts.homePage', key: 'new' },
      ])?.key,
      'new',
    );
    assert.equal(miniBlock([{ _id: 'homePage', key: null }]), null);
  });
});
