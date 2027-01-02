import test from 'node:test';
import assert from 'node:assert/strict';
import { bookingPhotos } from './booking-photos.ts';

const photo = (id: string) => ({ asset: { _id: id } }) as never;
const id = (p: unknown) => (p as { asset: { _id: string } } | null)?.asset._id ?? null;
const offers = [
  { name: 'Families', photo: null },
  { name: 'Portraits', photo: photo('portrait') },
  { name: 'Creative', photo: photo('creative') },
  { name: 'Digitals for models', confirmed: false, photo: photo('held') },
];

test('each card shows the picture of the session it leads to', () => {
  const p = bookingPhotos({ offers, close: photo('close') }, [photo('a'), photo('b')]);
  assert.equal(id(p.portrait), 'portrait');
  assert.equal(id(p.creative), 'creative');
  assert.equal(id(p.other), 'close');
});

test('"Family and children" never borrows a picture that is not of a family', () => {
  const covers = [photo('a'), photo('b'), photo('c')];
  assert.equal(bookingPhotos({ offers }, covers).family, null);
  assert.equal(bookingPhotos(null, covers).family, null);
  const withFamily = [{ name: 'Families', photo: photo('family') }, ...offers.slice(1)];
  assert.equal(id(bookingPhotos({ offers: withFamily }, covers).family), 'family');
});

test('the others fall back to her story covers, and to nothing when there are none', () => {
  const p = bookingPhotos(null, [photo('a'), null, photo('b'), photo('c')]);
  assert.deepEqual([id(p.portrait), id(p.creative), id(p.other)], ['a', 'b', 'c']);
  assert.deepEqual(Object.values(bookingPhotos(undefined)), [null, null, null, null]);
});

test('a session she has not confirmed lends no picture', () => {
  const held = [{ name: 'Creative', confirmed: false, photo: photo('held') }];
  assert.equal(bookingPhotos({ offers: held }).creative, null);
});
