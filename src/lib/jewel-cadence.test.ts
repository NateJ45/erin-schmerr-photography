// Safe to edit by hand
// The jewel cadence (src/lib/jewel-cadence.ts): one sage panel per page (direction E), never
// on the first or last row or against a dark band, and every jewel is a measured surface in
// src/lib/surfaces.ts.
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  JEWEL_ORDER,
  SAGE,
  assignJewels,
  jewelAt,
  jewelClass,
  jewelSurface,
  wantsJewel,
} from './jewel-cadence.ts';
import { SURFACE_BY_VALUE } from './surfaces.ts';

const b = (_type: string, extra: Record<string, unknown> = {}) => ({ _type, ...extra });

describe('jewel cadence', () => {
  it('every jewel is a measured surface with the class the band carries', () => {
    for (const j of JEWEL_ORDER) {
      const s = SURFACE_BY_VALUE[jewelSurface(j)];
      assert.ok(s, `no surface pair for ${j}`);
      assert.equal(s.className, jewelClass(j));
    }
  });

  it('gives a page ONE sage panel, never on its first row (direction E)', () => {
    const out = assignJewels([
      b('kindWords'),
      b('pressContents'),
      b('kindWords'),
      b('signedClose'),
      b('aboutStory'),
    ]);
    assert.equal(out[0], null);
    assert.deepEqual(out.filter(Boolean), [SAGE], 'exactly one coloured row, and it is the sage');
    assert.equal(out[1], SAGE);
  });

  it('deals nothing on a page whose own block draws the sage panel (PR B)', () => {
    for (const own of ['aboutApproach', 'processFigures', 'sessionOffers']) {
      const out = assignJewels([
        b('aboutOpening'),
        b('aboutStory'),
        b(own),
        b('kindWords'),
        b('x'),
      ]);
      assert.deepEqual(out, [null, null, null, null, null], own);
    }
  });

  it('hand-built pages take the sage too', () => {
    assert.equal(jewelAt(0), SAGE);
    assert.equal(jewelAt(7, 3), SAGE);
  });

  it('never puts colour on the last row, which sits on the jewel footer', () => {
    const out = assignJewels([b('aboutOpening'), b('aboutApproach'), b('kindWords')]);
    assert.equal(out[2], null);
  });

  it('keeps colour away from a dark band', () => {
    const out = assignJewels([b('aboutOpening'), b('kindWords'), b('ctaBandSection')]);
    assert.equal(out[1], null);
  });

  it('a content block asks for colour only with the Jewel look', () => {
    assert.equal(wantsJewel(b('richTextSection')), false);
    assert.equal(wantsJewel(b('richTextSection', { look: 'jewel' })), true);
    assert.equal(wantsJewel(b('richTextSection', { look: 'feature' })), false);
  });
});
