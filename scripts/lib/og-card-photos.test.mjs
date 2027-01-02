// Safe to edit by hand
// Which photographs a share card shows (og-card-photos.mjs). Nothing here goes on the network:
// the dataset and the picture server are both stand-ins.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { firstTwo, loadCards, photoUrls, readPhoto, yearOf } from './og-card-photos.mjs';

const photo = (id, more = {}) => ({
  asset: { _type: 'reference', _ref: `image-${id}-1440x1800-jpg` },
  ...more,
});
const project = { projectId: 'abc123', dataset: 'production' };
const folder = () => mkdtempSync(join(tmpdir(), 'og-photos-'));
/** A picture server that answers with the picture's own id, and counts what it was asked. */
const server = (gone = []) => {
  const asked = [];
  const get = async (url) => {
    const id = /production\/(\w+)-/.exec(url)[1];
    asked.push(id);
    return gone.includes(id)
      ? { ok: false, status: 404 }
      : { ok: true, status: 200, arrayBuffer: async () => new TextEncoder().encode(id).buffer };
  };
  return { get, asked };
};
const client = (data) => ({
  config: () => project,
  fetch: async () => {
    if (data instanceof Error) throw data;
    return data;
  },
});
const read = (uri) => Buffer.from(uri.split(',')[1], 'base64').toString();

test('the first two different photographs, past gaps and repeats', () => {
  const two = firstTwo([null, photo('a'), photo('a'), { asset: null }, photo('b'), photo('c')]);
  assert.deepEqual(
    two.map((p) => p.asset._ref.slice(6, 7)),
    ['a', 'b'],
  );
  assert.deepEqual(firstTwo(undefined), []);
});

test('a picture is cut to its place on the card, inside the crop chosen in the Studio', () => {
  const crop = { top: 0.1, bottom: 0, left: 0, right: 0 };
  const hotspot = { x: 0.5, y: 0.2, width: 0.3, height: 0.3 };
  const [left, right] = photoUrls([photo('a', { crop, hotspot }), photo('b')], project);
  assert.match(left, /w=430&h=630/);
  assert.match(left, /rect=\d+,180,/, 'the crop takes the top tenth off');
  assert.match(right, /w=430&h=630/);
  assert.match(photoUrls([photo('a')], project)[0], /w=866&h=630/, 'one alone fills both places');
});

test('a picture is downloaded once', async () => {
  const dir = folder();
  const { get, asked } = server();
  const url = photoUrls([photo('a')], project)[0];
  assert.equal(read(await readPhoto(url, dir, get)), 'a');
  assert.equal(read(await readPhoto(url, dir, get)), 'a');
  assert.deepEqual(asked, ['a']);
  assert.equal(readdirSync(dir).length, 1);
});

test('the site shows its own pair, with its name and its first town', async () => {
  const { get } = server();
  const data = { site: { name: 'Tate ', place: 'Cincinnati', photos: [photo('a'), photo('b')] } };
  const { site } = await loadCards({ client: client(data), dir: folder(), get });
  assert.deepEqual([site.name, site.place], ['Tate', 'Cincinnati']);
  assert.deepEqual(site.photos.map(read), ['a', 'b']);
});

test('half a pair, or a picture that is gone, leaves the photographs out', async () => {
  const half = { site: { photos: [photo('a'), null] } };
  const gone = { site: { photos: [photo('a'), photo('b')] } };
  const load = (data, get) => loadCards({ client: client(data), dir: folder(), get });
  assert.deepEqual((await load(half, server().get)).site.photos, []);
  assert.deepEqual((await load(gone, server(['b']).get)).site.photos, []);
});

test('About shows the two its own page opens with, or none', async () => {
  const load = (photos) =>
    loadCards({ client: client({ about: { photos } }), dir: folder(), get: server().get });
  assert.deepEqual((await load([photo('e'), photo('f')])).about.map(read), ['e', 'f']);
  assert.deepEqual((await load([photo('e'), null])).about, []);
});

test('no project and no answer are not errors', async () => {
  const empty = { site: { name: '', place: '', photos: [] }, about: [], stories: new Map() };
  assert.deepEqual(await loadCards({ client: null, dir: folder() }), empty);
  assert.deepEqual(await loadCards({ client: client(new Error('offline')), dir: folder() }), empty);
});

// scaffold: stories
test('a story shows its own first two and its year', async () => {
  const { get } = server();
  const data = {
    site: null,
    stories: [
      { title: 'Mint', date: '2023-11-25', photos: [photo('m'), photo('n'), photo('o')] },
      { title: 'One picture', date: null, photos: [photo('p')] },
      { title: 'Twice', date: '2024-01-01', photos: [photo('q')] },
      { title: 'Twice', date: '2025-01-01', photos: [photo('r')] },
    ],
  };
  const { stories } = await loadCards({ client: client(data), dir: folder(), get });
  assert.deepEqual(stories.get('Mint').photos.map(read), ['m', 'n']);
  assert.equal(stories.get('Mint').pen, '2023');
  assert.deepEqual(
    [stories.get('One picture').pen, stories.get('One picture').photos.length],
    ['', 1],
  );
  assert.equal(stories.get('Twice'), null, 'two stories with one title cannot be told apart');
});
// scaffold:end

test('the year of a date', () => {
  assert.equal(yearOf('2024-10-31'), '2024');
  assert.equal(yearOf(null), '');
});
