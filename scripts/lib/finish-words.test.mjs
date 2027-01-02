// scripts/finish-words.mjs: it replaces only the words it knows, leaves Erin's edits alone,
// changes nothing the second time, and every line it writes keeps the site's rules.
import test from 'node:test';
import assert from 'node:assert/strict';
import { EDITS } from '../finish-words.mjs';
import { carryOut, changes, plan, read } from './page-edits.mjs';

const SPEC = {
  id: 'page',
  edits: [
    [['blocks', 'hero', 'line'], 'Placeholder: a line.', 'A finished line.'],
    [['blocks', 'hero', 'price'], 'from $[price]', undefined],
    [['blocks', 'offer', 'confirmed'], undefined, false],
    [
      ['blocks', 'offer', 'answer', 0, 'children', 0, 'text'],
      'Placeholder: an answer.',
      'An answer.',
    ],
  ],
  insert: { after: ['blocks', 'hero'], item: { _key: 'new', _type: 'block' } },
};
const page = (over = {}) => ({
  _id: 'page',
  blocks: [
    { _key: 'hero', line: 'Placeholder: a line.', price: 'from $[price]', ...over },
    { _key: 'offer', answer: [{ children: [{ text: 'Placeholder: an answer.' }] }] },
  ],
});

test('the known words are replaced, cleared and inserted', () => {
  const next = carryOut(page(), SPEC);
  assert.deepEqual(next.blocks, [
    { _key: 'hero', line: 'A finished line.' },
    { _key: 'new', _type: 'block' },
    { _key: 'offer', answer: [{ children: [{ text: 'An answer.' }] }], confirmed: false },
  ]);
});

test('a second run changes nothing', () => {
  const p = plan(carryOut(page(), SPEC), SPEC);
  assert.equal(changes(p), 0);
  assert.deepEqual(p.skipped, []);
});

test('words Erin has written are left alone, and said so', () => {
  const doc = page({ line: 'Her own line.', price: 'from $500' });
  const p = plan(doc, SPEC);
  assert.equal(p.skipped.length, 2);
  const next = carryOut(doc, SPEC);
  assert.equal(next.blocks[0].line, 'Her own line.');
  assert.equal(next.blocks[0].price, 'from $500');
});

test('a block she has removed is reported, not recreated', () => {
  const doc = { _id: 'page', blocks: [{ _key: 'hero', line: 'Placeholder: a line.' }] };
  const p = plan(doc, SPEC);
  assert.ok(p.skipped.some((s) => /not on the page/.test(s)));
  assert.equal(read(doc, ['blocks', 'offer', 'answer']).found, false);
});

/** Every string inside a value, however deep, leaving out ids and references. */
const words = (v, key = '') => {
  if (typeof v === 'string') return key.startsWith('_') ? [] : [v];
  if (Array.isArray(v)) return v.flatMap((x) => words(x));
  if (v && typeof v === 'object') return Object.entries(v).flatMap(([k, x]) => words(x, k));
  return [];
};

test('every line it writes is finished, and in her voice', () => {
  const lines = EDITS.flatMap(({ edits, insert }) => [
    ...edits.flatMap(([, , next]) => words(next)),
    ...(insert ? words(insert.item) : []),
  ]);
  assert.ok(lines.length > 40);
  for (const line of lines) {
    assert.doesNotMatch(line, /placeholder|\[|—|to confirm/i, line);
    assert.doesNotMatch(
      line,
      /capturing|memories|timeless|your story|passion|delve|leverage|seamless|navigate/i,
      line,
    );
    assert.doesNotMatch(line, /colour|favourite/, line);
  }
});
