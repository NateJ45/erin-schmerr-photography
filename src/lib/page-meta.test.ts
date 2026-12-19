// Real words in titles (page-meta.ts).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pageTitle, storyName } from './page-meta.ts';

test('a story with no title is never called "null"', () => {
  for (const empty of [null, undefined, '', '   ']) {
    assert.equal(storyName(empty), 'Untitled story');
    assert.equal(pageTitle(null, `${storyName(empty)} | Site`), 'Untitled story | Site');
  }
  assert.equal(storyName(' Winter light '), 'Winter light');
});
