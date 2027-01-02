// Safe to edit by hand
// The facts only Erin knows: left out while there is no answer, in place once there is one. And
// nothing the code itself says to a parent reads as unfinished.
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { answerText, replyPromise } from './answers.ts';
import { publicText } from './public-words.ts';
import { GUIDE, guideChapters, splitTurn } from '../data/sitting-guide.ts';
import { KIND_LINES, PROMISES, QUESTIONS, STEPS } from '../data/funnel.ts';

const headings = (a: Parameters<typeof guideChapters>[0]) =>
  guideChapters(a).flatMap((c) => c.notes.map((n) => n.heading));

describe('answers', () => {
  it('an empty or stand-in answer is no answer', () => {
    assert.equal(answerText(null, 'answerReply'), undefined);
    assert.equal(answerText({ answerReply: '  ' }, 'answerReply'), undefined);
    assert.equal(answerText({ answerReply: 'Placeholder: a day?' }, 'answerReply'), undefined);
    assert.equal(answerText({ answerReply: ' In two days ' }, 'answerReply'), 'In two days');
  });

  it('the reply promise reads as a sentence', () => {
    assert.equal(replyPromise(undefined), undefined);
    assert.equal(replyPromise({ answerReply: 'I reply soon' }), 'I reply soon.');
    assert.equal(replyPromise({ answerReply: 'I reply soon.' }), 'I reply soon.');
  });
});

describe('the sitting guide', () => {
  it('leaves a note out until she has answered it', () => {
    const before = headings(null);
    assert.ok(!before.includes('How long it takes'));
    assert.ok(!before.includes('Hair and makeup'));
    const after = headings({ answerSittingLength: 'About an hour.', answerHairMakeup: 'Yes.' });
    assert.ok(after.includes('How long it takes') && after.includes('Hair and makeup'));
    assert.equal(after.length, before.length + 2);
  });

  it('adds her answer after the words a note already has', () => {
    const note = guideChapters({ answerViewing: 'Usually within a month.' })
      .flatMap((c) => c.notes)
      .find((n) => n.heading === 'Seeing your portraits');
    assert.match(note!.body, /your album\. Usually within a month\.$/);
  });

  it('reads finished with no answers at all', () => {
    for (const c of guideChapters(null)) {
      assert.ok(c.notes.length >= 2, `${c.title} has too few notes`);
      assert.ok(splitTurn(c.title, c.turn)[1], `${c.title} has no turn`);
      for (const n of c.notes) assert.ok(publicText(n.body), n.heading);
    }
    assert.ok(publicText(GUIDE.dek) && publicText(GUIDE.pull));
  });
});

describe('the booking page', () => {
  it('says nothing unfinished, and a question with no words names whose answer it waits for', () => {
    for (const line of [...PROMISES, ...Object.values(KIND_LINES)])
      assert.ok(publicText(line), line);
    for (const s of STEPS) assert.ok(publicText(s.title) && publicText(s.body), s.title);
    for (const q of QUESTIONS) assert.ok(q.answer || publicText(q.a), q.q);
  });
});
