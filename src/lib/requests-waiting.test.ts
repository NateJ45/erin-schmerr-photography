// Home's "Waiting for you" must never say nobody is waiting while somebody is.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { unanswered } from './requests-waiting.ts';
import { statusFor } from './studio-messages.ts';

test('a request counts whether or not its email went out', () => {
  const emailed = { status: statusFor(undefined, true) };
  const stored = { status: statusFor(undefined, false) };
  assert.deepEqual(unanswered([emailed, stored]), [emailed, stored]);
});

test('an answered request and spam do not', () => {
  const done = [{ status: statusFor('replied', false) }, { status: statusFor('spam', true) }];
  assert.deepEqual(unanswered(done), []);
});
