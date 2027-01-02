// scaffold-file: about
// The About page's new opening (scripts/finish-about.mjs), on the page as we built it in November:
// what it changes, what stays hers, and that nothing she has edited is touched.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PHOTOS, WORDS, specFor } from '../finish-about.mjs';
import { ABOUT_SECTIONS } from '../set-about-sections.mjs';
import { carryOut, changes, plan, read } from './page-edits.mjs';

// The five figures came later, from her stories.
const figure = ([file, caption], i) => ({
  _key: `fig-${i + 1}`,
  _type: 'image',
  asset: { _type: 'reference', _ref: `image-${file}-1080x1350-jpg` },
  caption,
});
const FIGURES = [
  ['3aa14321', 'From American Sign Museum'],
  ['476e7fa6', 'From Taking Up Space'],
  ['2693aa2f', 'From A 1950s Halloween at home'],
  ['1246e556', 'From The vintage dress'],
  ['793c551c', 'From Pink Halloween'],
];
const page = () => ({
  _id: 'aboutPage',
  _type: 'aboutPage',
  pageBuilder: structuredClone(ABOUT_SECTIONS).map((s) =>
    s._key === 'about-process' ? { ...s, figures: FIGURES.map(figure) } : s,
  ),
});
const words = (body) => body.map((b) => b.children.map((c) => c.text).join(''));

test('Erin opens the page beside one of her photographs, and is on it once', () => {
  const doc = page();
  const next = carryOut(doc, specFor(doc));
  const [hero, story] = next.pageBuilder;
  const refs = [hero.image, hero.imageRight, story.portrait].map((p) => p.asset._ref);
  assert.match(refs[0], /^image-71c89d3e/);
  assert.equal(new Set(refs).size, 3);
  for (const p of [hero.image, hero.imageRight, story.portrait]) {
    assert.match(p.asset._ref, /^image-[0-9a-f]{40}-\d+x\d+-jpg$/);
    assert.ok(p.alt.length > 20 && p.alt.length <= 160);
    assert.ok(p.hotspot.x > 0 && p.hotspot.y > 0);
  }
  assert.equal(changes(plan(next, specFor(next))), 0, 'a second run changes nothing');
});

test('a figure changes its photograph and its label, and keeps its place', () => {
  const doc = page();
  const figures = carryOut(doc, specFor(doc)).pageBuilder.find(
    (b) => b._key === 'about-process',
  ).figures;
  assert.deepEqual(
    figures.map((f) => f._key),
    ['fig-1', 'fig-2', 'fig-3', 'fig-4', 'fig-5'],
  );
  assert.match(figures[3].asset._ref, /^image-898f65f9/);
  assert.deepEqual(
    figures.map((f) => f.caption),
    [
      'At the American Sign Museum',
      'From Taking Up Space',
      'From A 1950s Halloween at home',
      'From A Midsummer Night’s Dream',
      'From Pink Halloween',
    ],
  );
});

test('families come first, and her own sentences stay word for word', () => {
  const doc = page();
  const next = carryOut(doc, specFor(doc));
  const [hero, story, approach] = next.pageBuilder;
  assert.match(hero.subhead, /^I photograph families/);
  assert.ok(hero.subhead.length <= 160);
  assert.equal(hero.headline, ABOUT_SECTIONS[0].headline.replaceAll('_', ''));
  assert.deepEqual(story.body, ABOUT_SECTIONS[1].body);
  const lines = words(approach.body);
  assert.equal(lines.length, 3);
  assert.match(lines[0], /^With families/);
  assert.match(lines[1], /^I never prioritize beauty standards\./);
  assert.equal(lines[2], words(ABOUT_SECTIONS[2].body)[1]);
});

test('whatever she has changed is left alone', () => {
  const doc = page();
  doc.pageBuilder[0].image = { _type: 'image', asset: { _ref: 'image-hers-10x10-jpg' } };
  doc.pageBuilder[0].subhead = 'My own line.';
  doc.pageBuilder[2].body = doc.pageBuilder[2].body.slice(0, 1);
  const next = carryOut(doc, specFor(doc));
  assert.deepEqual(next.pageBuilder[0].image, doc.pageBuilder[0].image);
  assert.equal(next.pageBuilder[0].subhead, 'My own line.');
  assert.deepEqual(next.pageBuilder[2].body, doc.pageBuilder[2].body);
});

test('the words alone, for a copy of the content without these photographs', () => {
  const doc = page();
  const next = carryOut(doc, specFor(doc, { photos: false }));
  for (const [path] of PHOTOS) assert.deepEqual(read(next, path), read(doc, path));
  assert.equal(changes(plan(doc, specFor(doc, { photos: false }))), WORDS.length);
});

test('no other page', () => {
  assert.equal(specFor({ _id: 'homePage', pageBuilder: [] }), null);
  assert.equal(specFor(null), null);
});
