// The booking page's stored half (scripts/finish-booking.mjs): what is still as we left it
// changes, what she has changed is left alone.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { EDITS, specFor } from '../finish-booking.mjs';
import { carryOut, changes, plan } from './page-edits.mjs';

const SIGN = 'image-f86ca3b541a0c0404b7955e5a07d4efa6fc97084-1080x1350-jpg';
const sessions = (ref = SIGN) => ({
  _id: 'page-sessions',
  pageBuilder: [
    {
      _key: 'sx-offers',
      _type: 'sessionOffers',
      offers: [
        { _key: 'offer-family', name: 'Families' },
        {
          _key: 'offer-creative',
          name: 'Creative',
          photo: { _type: 'image', alt: 'Under a giant lit boot', asset: { _ref: ref } },
        },
      ],
    },
  ],
});

test('a face takes the place of the lit sign, and a second run changes nothing', () => {
  const doc = sessions();
  const next = carryOut(doc, specFor(doc));
  const [family, creative] = next.pageBuilder[0].offers;
  assert.deepEqual(family, doc.pageBuilder[0].offers[0]);
  assert.equal(creative.name, 'Creative');
  assert.match(creative.photo.asset._ref, /^image-df9eb037/);
  assert.match(creative.photo.alt, /violet hair/);
  const { x, y } = creative.photo.hotspot;
  assert.ok(x > 0.5 && y < 0.4, 'the face is high and to the right');
  assert.equal(changes(plan(next, specFor(next))), 0);
});

test('a photograph she has put there stays', () => {
  const doc = sessions('image-abc-10x10-jpg');
  assert.deepEqual(carryOut(doc, specFor(doc)), doc);
});

test('the search result fits, and says what the page says', () => {
  const [[, old, next]] = EDITS.contactPage;
  const doc = { _id: 'drafts.contactPage', seoDescription: old, seoTitle: 'Hers' };
  const after = carryOut(doc, specFor(doc));
  assert.equal(after.seoDescription, next);
  assert.equal(after.seoTitle, 'Hers');
  assert.ok(next.length <= 160, `${next.length} characters`);
  assert.doesNotMatch(next, /—|sitting|reserve/i);
  const hers = { _id: 'contactPage', seoDescription: 'Come and talk to me.' };
  assert.deepEqual(carryOut(hers, specFor(hers)), hers);
});

test('the privacy date moves only from the day we set', () => {
  const ours = { _id: 'privacyPage', lastUpdated: '2027-01-01' };
  assert.equal(carryOut(ours, specFor(ours)).lastUpdated, '2027-01-02');
  const later = { _id: 'privacyPage', lastUpdated: '2027-03-04' };
  assert.deepEqual(carryOut(later, specFor(later)), later);
});

test('no other document is touched', () => {
  assert.equal(specFor({ _id: 'aboutPage' }), null);
  assert.equal(specFor(null), null);
});
