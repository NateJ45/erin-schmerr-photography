import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isBookingHref } from './booking-href.ts';

test('the consultation and guide paths are booking actions', () => {
  for (const h of ['/contact/', '/contact', '/contact/?from=sessions', '/guide/', '/guide/read/']) {
    assert.equal(isBookingHref(h), true, h);
  }
});

test('an in-page booking anchor is a booking action', () => {
  assert.equal(isBookingHref('#book'), true);
  assert.equal(isBookingHref('/sessions/#booking'), true);
});

test('everything else is not', () => {
  for (const h of [
    '/',
    '/about/',
    '/stories/',
    '/contacts-old/',
    '/guidelines/',
    'https://example.com/contact/',
    'mailto:hello@example.com',
    'tel:+15555550100',
    '',
    undefined,
    null,
  ]) {
    assert.equal(isBookingHref(h as string), false, String(h));
  }
});
