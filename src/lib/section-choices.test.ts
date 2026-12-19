import { test } from 'node:test';
import assert from 'node:assert/strict';
import { narrowedChoices, offeredTypes, siteChoices } from './section-choices.ts';

const names = (l: { of?: { name: string }[] }) => (l.of ?? []).map((t) => t.name);
const list = {
  of: [{ name: 'heroSection' }, { name: 'kindWords' }, { name: 'sessionRow' }],
  options: {
    insertMenu: {
      groups: [
        { name: 'site', of: ['kindWords'] },
        { name: 'sessions', of: ['sessionRow'] },
      ],
    },
  },
};

test("only the site's own blocks are offered", () => {
  assert.deepEqual(names(siteChoices(list, new Set(['kindWords', 'sessionRow']))), [
    'kindWords',
    'sessionRow',
  ]);
});

test('a list with none of them keeps everything', () => {
  assert.equal(siteChoices(list, new Set(['other'])), list);
});

test('a narrowed page offers its own blocks and what it already holds', () => {
  const n = narrowedChoices(list, ['sessionRow'], ['heroSection']);
  assert.deepEqual(names(n), ['heroSection', 'sessionRow']);
  assert.deepEqual(
    n.options.insertMenu.groups.map((g) => g.name),
    ['sessions'],
  );
});

test('a hidden block already on the page stays in the list, so its row is drawn', () => {
  assert.deepEqual(names(siteChoices(list, new Set(['kindWords']), ['heroSection'])), [
    'heroSection',
    'kindWords',
  ]);
});

test('but it is not offered again', () => {
  const site = new Set(['kindWords', 'sessionRow']);
  assert.deepEqual(offeredTypes(site), ['kindWords', 'sessionRow']);
  assert.deepEqual(offeredTypes(site, ['sessionRow'], ['heroSection', 'kindWords']), [
    'sessionRow',
    'kindWords',
  ]);
});
