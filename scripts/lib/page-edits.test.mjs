import test from 'node:test';
import assert from 'node:assert/strict';
import { any, carryOut, changes, EMPTY, plan, read } from './page-edits.mjs';

const doc = {
  _id: 'page',
  blocks: [
    { _key: 'one', words: 'old', photo: { alt: 'x', asset: { _ref: 'a', _type: 'reference' } } },
  ],
};
const at = (...path) => ['blocks', 'one', ...path];

test('a field is written only while it still says what we expect', () => {
  assert.equal(changes(plan(doc, { edits: [[at('words'), 'old', 'new']] })), 1);
  const edited = plan(doc, { edits: [[at('words'), 'something else', 'new']] });
  assert.equal(changes(edited), 0);
  assert.equal(edited.skipped.length, 1);
});

test('an object that comes back with its keys in another order is the same object', () => {
  const next = { asset: { _type: 'reference', _ref: 'a' }, alt: 'x' };
  const p = plan(doc, { edits: [[at('photo'), EMPTY, next]] });
  assert.deepEqual([changes(p), p.done, p.skipped.length], [0, 1, 0]);
});

test('expected may be several values, or a question', () => {
  const several = plan(doc, { edits: [[at('words'), any('older', 'old'), 'new']] });
  assert.equal(changes(several), 1);
  const asks = (v) => v?.asset?._ref === 'a';
  assert.equal(changes(plan(doc, { edits: [[at('photo'), asks, EMPTY]] })), 1);
});

test('carrying a plan out changes a copy, and leaves nothing for a second run', () => {
  const spec = {
    edits: [
      [at('words'), 'old', 'new'],
      [at('photo'), (v) => !!v, EMPTY],
    ],
    insert: { after: at(), item: { _key: 'two', words: 'added' } },
  };
  const next = carryOut(doc, spec);
  assert.equal(read(next, at('words')).value, 'new');
  assert.equal('photo' in next.blocks[0], false);
  assert.equal(next.blocks[1]._key, 'two');
  assert.equal(doc.blocks.length, 1);
  assert.equal(changes(plan(next, spec)), 0);
});
