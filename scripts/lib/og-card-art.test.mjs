// Safe to edit by hand
// The share card's drawing (og-card-art.mjs): what stands on it, and that its words fit.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CARD, WORDS, drawCard, nameBlock, nameLines, titleSize } from './og-card-art.mjs';

const NAME = 'Tate Fine Art Photography';
const PAIR = ['data:image/jpeg;base64,AAAA', 'data:image/jpeg;base64,BBBB'];
/** The words a person reads on the card, with the style sheet and the tags taken out. */
const words = (html) =>
  html
    .replace(/<style>[\s\S]*?<\/style>/, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[\s\u00a0]+/g, ' ')
    .trim();

test('a page shows the name, its own words, the town and two photographs', () => {
  const html = drawCard({ name: NAME, title: 'Sessions', pen: 'Cincinnati', photos: PAIR });
  assert.equal(words(html), 'TATE FINE ART PHOTOGRAPHY Sessions Cincinnati');
  assert.equal(html.match(/<img /g).length, 2);
  assert.ok(html.indexOf('AAAA') < html.indexOf('BBBB'), 'the first photograph stands first');
});

test('one photograph fills the room of two', () => {
  const html = drawCard({ name: NAME, title: 'Mint', photos: PAIR.slice(0, 1) });
  assert.match(html, new RegExp(`<img [^>]*width="${CARD.photo * 2 + CARD.seam}"`));
});

test('with no photographs the same words stand alone', () => {
  const html = drawCard({ name: NAME, title: 'Sessions', pen: 'Cincinnati' });
  assert.equal(words(html), 'TATE FINE ART PHOTOGRAPHY Sessions');
  assert.ok(!html.includes('<img'));
});

test('the same card is the same HTML, so an unchanged one is not drawn again', () => {
  const card = { name: NAME, title: 'Sleepy Hollow', pen: '2024', photos: PAIR, story: true };
  assert.equal(drawCard(card), drawCard({ ...card }));
});

test('a title cannot break the page it is drawn on', () => {
  const html = drawCard({ name: NAME, title: '<b>Tom & "Jo"</b>', photos: PAIR });
  assert.ok(html.includes('&lt;b&gt;Tom &amp; &quot;Jo&quot;&lt;/b&gt;'));
});

test('a title never opens with a lone "A"', () => {
  const html = drawCard({ name: NAME, title: 'A Midsummer Night’s Dream', photos: PAIR });
  assert.ok(html.includes('A\u00a0Midsummer'));
  assert.ok(drawCard({ name: NAME, title: 'Book a talk', photos: PAIR }).includes('Book a talk'));
});

test('a title is as large as its longest word and the room allow', () => {
  assert.equal(titleSize('Mint', 130), 60);
  assert.ok(titleSize('Book a consultation', 130) >= 44);
  assert.ok(titleSize('Book a complimentary consultation', 130) < 40);
  // Two lines of 55 fit a room of 130; three do not.
  const about = titleSize('About Erin Schmerr', 130);
  assert.ok(about > 50 && about < 60, `${about}`);
  assert.equal(titleSize('Supercalifragilisticexpialidocious', 130), 30);
});

test('the name is a block: every line as wide as the next', () => {
  assert.deepEqual(nameLines(NAME), ['TATE', 'FINE ART', 'PHOTOGRAPHY']);
  assert.deepEqual(nameLines('Erin Schmerr'), ['ERIN', 'SCHMERR']);
  const { svg, height } = nameBlock(NAME, WORDS);
  const lines = [...svg.matchAll(/<text x="([-\d.]+)"[^>]*textLength="([\d.]+)"/g)];
  assert.equal(lines.length, 3);
  // Set by their ink, so a line may run a hair past the edge or stop a hair short of it.
  for (const [, x, length] of lines) {
    assert.ok(Math.abs(Number(x) + Number(length) - WORDS) < WORDS * 0.02);
  }
  assert.ok(height < CARD.height / 2, 'the name leaves the lower half to the page');
});
