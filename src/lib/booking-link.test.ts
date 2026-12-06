// Safe to edit by hand
// Unit tests for booking-link.ts: the kind a session's name points at, and the request link.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { kindForSession, sessionBookingHref } from './booking-link.ts';

test('a session name picks the chapter II questions', () => {
  assert.equal(kindForSession('Family'), 'family');
  assert.equal(kindForSession('Little ones'), 'family');
  assert.equal(kindForSession('Signature fine art'), 'family');
  assert.equal(kindForSession('Portrait (just me)'), 'portrait');
  assert.equal(kindForSession('Model and creative'), 'creative');
  assert.equal(kindForSession(undefined), 'family');
});

test('the link carries the kind and the name', () => {
  assert.equal(sessionBookingHref('Little ones'), '/contact/?topic=family&about=Little+ones');
  assert.equal(sessionBookingHref('', '/contact/?x=1'), '/contact/?topic=family');
  assert.equal(sessionBookingHref('Portrait', '/book/'), '/book/?topic=portrait&about=Portrait');
});
