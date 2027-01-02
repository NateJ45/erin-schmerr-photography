// "Wall art" leads to the drawn wall (scripts/finish-wall.mjs): what is still as we left it moves,
// what she has changed is left alone.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { specFor } from '../finish-wall.mjs';
import { carryOut, changes, plan } from './page-edits.mjs';

const OLD = '044a7b34b8a8c2b6b9e7e2a7a3d0b5f1c6d7e8f9-1080x1350-jpg';
const size = (key, name, width, height) => ({
  _key: `size-${key}`,
  _type: 'wallSize',
  name,
  width,
  height,
});
const sessions = () => ({
  _id: 'page-sessions',
  pageBuilder: [
    { _key: 'sx-opening', _type: 'sessionsOpening' },
    {
      _key: 'sx-heirlooms',
      _type: 'heirloomsSpec',
      eyebrow: 'What you keep',
      heading: 'Heirlooms',
      pieces: [
        {
          _key: 'piece-wall',
          name: 'On your wall',
          photos: [{ _key: 'wall-photo', asset: { _ref: `image-${OLD}` } }],
        },
        { _key: 'piece-album', name: 'The heirloom album' },
      ],
      sizesConfirmed: false,
      sizes: [
        size('mini', 'Mini', 8, 10),
        size('petite', 'Petite', 11, 14),
        size('classic', 'Classic', 16, 20),
        size('grand', 'Grand', 24, 36),
        size('statement', 'Statement', 40, 60),
      ],
    },
  ],
});

test('three photographs hang, our guessed sizes go, and a second run changes nothing', () => {
  const doc = sessions();
  const next = carryOut(doc, specFor(doc));
  const block = next.pageBuilder[1];
  assert.equal(block.eyebrow, 'Wall art and albums');
  assert.equal(block.sizes, undefined);
  assert.equal(block.sizesConfirmed, false, 'her tick still has to come');
  const photos = block.pieces[0].photos;
  assert.equal(photos.length, 3);
  assert.equal(new Set(photos.map((p) => p._key)).size, 3, 'every one has its own key');
  for (const photo of photos) {
    assert.equal(photo._type, 'image');
    assert.match(photo.asset._ref, /^image-/);
    assert.ok(photo.alt.length > 10, 'and a description');
  }
  assert.deepEqual(block.pieces[1], doc.pageBuilder[1].pieces[1]);
  assert.equal(changes(plan(next, specFor(next))), 0);
});

test('sizes she has typed or changed stay', () => {
  const doc = sessions();
  doc.pageBuilder[1].sizes[2].name = 'Medium';
  assert.equal(carryOut(doc, specFor(doc)).pageBuilder[1].sizes.length, 5);
  const more = sessions();
  more.pageBuilder[1].sizes.push(size('x', 'Panorama', 60, 20));
  assert.equal(carryOut(more, specFor(more)).pageBuilder[1].sizes.length, 6);
});

test('photographs she has put there stay', () => {
  const doc = sessions();
  doc.pageBuilder[1].pieces[0].photos = [{ _key: 'mine', asset: { _ref: 'image-abc-10x10-jpg' } }];
  const next = carryOut(doc, specFor(doc));
  assert.deepEqual(next.pageBuilder[1].pieces[0].photos, doc.pageBuilder[1].pieces[0].photos);
});

test('the menu and the home band open the wall, on the page and on an open draft', () => {
  for (const prefix of ['', 'drafts.']) {
    const menu = {
      _id: `${prefix}siteSettings`,
      navItems: [
        { _key: 'nav-wall', _type: 'navLink', label: 'Wall art', href: '/#wall' },
        { _key: 'nav-about', _type: 'navLink', label: 'About', href: '/about/' },
      ],
    };
    const next = carryOut(menu, specFor(menu));
    assert.equal(next.navItems[0].href, '/sessions/#wall-art');
    assert.deepEqual(next.navItems[1], menu.navItems[1]);
    const home = {
      _id: `${prefix}homePage`,
      pageBuilder: [
        {
          _key: 'home-wall',
          _type: 'wallFeature',
          cta: { label: 'Prints and albums', href: '/contact/' },
        },
      ],
    };
    assert.deepEqual(carryOut(home, specFor(home)).pageBuilder[0].cta, {
      label: 'Prints and albums',
      href: '/sessions/#wall-art',
    });
  }
});

test('no other document is touched', () => {
  assert.equal(specFor({ _id: 'aboutPage' }), null);
  assert.equal(specFor(null), null);
});
