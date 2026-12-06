// Safe to edit by hand
// Unit tests for set-booking-label.mjs: only whole old wordings move, by keyed path.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { planRelabel } from '../set-booking-label.mjs';

test('replaces whole old wordings at keyed paths, nothing else', () => {
  const doc = {
    _id: 'page-sessions',
    _type: 'page',
    title: 'Sessions',
    pageBuilder: [
      { _key: 'a', _type: 'sessionOffers', askLabel: 'Ask about this session' },
      { _key: 'b', _type: 'sessionsClose', cta: { label: 'Reserve a consultation' } },
      { _key: 'c', _type: 'x', line: 'Book a session today' },
    ],
    navItems: [{ _key: 'n1', label: 'Book a session' }],
  };
  assert.deepEqual(planRelabel(doc), [
    {
      path: 'pageBuilder[_key=="a"].askLabel',
      from: 'Ask about this session',
      to: 'Book a consultation',
    },
    {
      path: 'pageBuilder[_key=="b"].cta.label',
      from: 'Reserve a consultation',
      to: 'Book a consultation',
    },
    { path: 'navItems[_key=="n1"].label', from: 'Book a session', to: 'Book a consultation' },
  ]);
});

test('leaves prints and system fields alone', () => {
  assert.deepEqual(planRelabel({ _id: 'Book a session', label: 'Ask about prints' }), []);
});
