import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  answered,
  inPreview,
  isHeld,
  publicLines,
  publicText,
  shownTo,
  wordsFor,
} from './public-words.ts';

const block = (text: string) => [{ _type: 'block', children: [{ _type: 'span', text }] }];

describe('publicText', () => {
  it('keeps real words exactly as they came', () => {
    assert.equal(publicText('Outdoors, or in your own home.'), 'Outdoors, or in your own home.');
    assert.equal(publicText('from $450'), 'from $450');
  });
  it('drops every kind of stand-in this site has printed', () => {
    for (const stub of [
      'Placeholder',
      'Placeholder: what you photograph, and where.',
      'from $[price]',
      '[date], [place]',
      '[date], at a family home',
      'Client name',
      'Hair stylist name',
      'Replace this with the label on the scheduling link.',
      'Service one (replace me)',
      'hello@example.com',
      '  ',
      null,
      undefined,
      42,
    ])
      assert.equal(publicText(stub), undefined, String(stub));
  });
  it('drops a line that only ends in a stand-in sentence', () => {
    assert.equal(
      publicText('Editorial work that starts from a film. Placeholder: Erin sets the looks.'),
      undefined,
    );
  });
  it('does not mistake ordinary words for a stand-in', () => {
    assert.ok(publicText('Tell me the name of the film you love.'));
    assert.ok(publicText('Bring one small comfort from home.'));
  });
});

describe('publicLines', () => {
  it('keeps the finished lines in order', () => {
    assert.deepEqual(publicLines(['One', 'Placeholder: two', '', 'Three']), ['One', 'Three']);
    assert.deepEqual(publicLines(null), []);
  });
});

describe('confirmed boxes', () => {
  it('holds only what is switched off', () => {
    assert.equal(isHeld({ confirmed: false }), true);
    assert.equal(isHeld({ confirmed: true }), false);
    assert.equal(isHeld({}), false);
    assert.equal(isHeld(null), false);
    assert.equal(isHeld({ tiersConfirmed: false }, 'tiersConfirmed'), true);
  });
  it('hides held items from visitors and shows them in the preview', () => {
    const items = [{ id: 1 }, { id: 2, confirmed: false }];
    assert.deepEqual(
      shownTo(items, false).map((i) => i.id),
      [1],
    );
    assert.equal(shownTo(items, true).length, 2);
  });
});

describe('answered', () => {
  it('keeps a question only once its answer is real', () => {
    const q = (answer: unknown) => ({ question: 'Do you offer prints?', answer });
    assert.equal(answered([q(block('Yes, wall art and albums.'))]).length, 1);
    assert.equal(answered([q(block('Placeholder: prints, albums.'))]).length, 0);
    assert.equal(answered([q([])]).length, 0);
  });
});

describe('inPreview', () => {
  it('is the preview route only', () => {
    assert.equal(inPreview({ pathname: '/preview/sessions/' }), true);
    assert.equal(inPreview({ pathname: '/sessions/' }), false);
  });
});

describe('wordsFor', () => {
  it('prints finished words in public, and whatever is stored in the preview', () => {
    const visitor = wordsFor({ pathname: '/sessions/' });
    const preview = wordsFor({ pathname: '/preview/sessions/' });
    assert.equal(visitor('Placeholder: how it goes.'), undefined);
    assert.equal(preview('Placeholder: how it goes.'), 'Placeholder: how it goes.');
    assert.equal(visitor('We talk first.'), 'We talk first.');
    assert.equal(preview('   '), undefined);
  });
});
