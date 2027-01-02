// scaffold-file: sessions
// The Sessions page's order (scripts/finish-sessions.mjs): the parts move only while they stand
// as we left them, and nothing inside them changes but the closing word.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { IS, WAS, specFor } from '../finish-sessions.mjs';
import { carryOut, changes, plan } from './page-edits.mjs';

const page = (keys = WAS, word = 'Begin') => ({
  _id: 'page-sessions',
  title: 'Sessions',
  pageBuilder: keys.map((_key) => ({
    _key,
    heading: `The ${_key} heading`,
    ...(_key === 'sx-close' ? { word } : {}),
  })),
});
const order = (doc) => doc.pageBuilder.map((p) => p._key);

test('the same eight parts, in the order people ask', () => {
  assert.deepEqual([...IS].sort(), [...WAS].sort());
  const doc = page();
  const next = carryOut(doc, specFor(doc));
  assert.deepEqual(order(next), IS);
  for (const part of next.pageBuilder) assert.equal(part.heading, `The ${part._key} heading`);
  assert.equal('word' in next.pageBuilder.at(-1), false);
  assert.equal(doc.pageBuilder.at(-1).word, 'Begin', 'the original is not touched');
  assert.equal(changes(plan(next, specFor(next))), 0);
});

test('a draft moves with the page, and another page is passed by', () => {
  const draft = { ...page(), _id: 'drafts.page-sessions' };
  assert.deepEqual(order(carryOut(draft, specFor(draft))), IS);
  assert.equal(specFor({ _id: 'aboutPage', pageBuilder: page().pageBuilder }), null);
});

test('an order of her own, a part she added and a word she wrote stay', () => {
  const moved = page([...WAS.slice(1), WAS[0]]);
  const added = page([...WAS, 'her-own']);
  for (const doc of [moved, added]) {
    const p = plan(doc, specFor(doc));
    assert.equal(changes(p), 0);
    assert.equal(p.skipped.length, 1);
    assert.deepEqual(carryOut(doc, specFor(doc)), doc);
  }
  const hers = page(WAS, 'Hello');
  assert.equal(carryOut(hers, specFor(hers)).pageBuilder.at(-1).word, 'Hello');
});
