// =============================================================================
// finish-wall.mjs - "Wall art" leads to a wall (2027-01-02)
// =============================================================================
// The menu's "Wall art" slid down the home page to a family outdoors, whose button opened the
// booking form: nothing on a wall. The Heirlooms section of the Sessions page now draws one
// (src/components/sessions/WallRoom.astro), at /sessions/#wall-art. This script:
//   1. points the menu's "Wall art" and the home band's button there;
//   2. hangs three of her photographs on it, from one sitting (one large, a pair, a row);
//   3. names both things people keep in the small line over the heading;
//   4. takes out the five print sizes. They were our guess, they were never public, and the
//      Studio should ask her for hers, not for a yes to ours.
//
// IT NEVER OVERWRITES HER. Each edit names what it expects to find; anything that reads otherwise
// has been changed since, so it is left alone and listed. Running it twice changes nothing. The
// rules are scripts/lib/page-edits.mjs.
//
//   node scripts/finish-wall.mjs                                   # the plan, nothing written
//   NCS_PRODUCTION_WRITE=yes node scripts/finish-wall.mjs --apply  # backs up, then writes
//
// Deploy the page that draws the wall first: until then #wall-art is not there. The site is built
// from what is stored, so start a deploy after it.
// =============================================================================
import { pathToFileURL } from 'node:url';
import { holds, picture } from './finish-pictures.mjs';
import { EMPTY, runEdits } from './lib/page-edits.mjs';

const WALL = '/sessions/#wall-art';
const heirlooms = (...path) => ['pageBuilder', 'sx-heirlooms', ...path];

/** The five sizes set-sessions.mjs suggested. Cleared only while nobody has touched them. */
const OUR_SIZES = [
  ['mini', 'Mini', 8, 10],
  ['petite', 'Petite', 11, 14],
  ['classic', 'Classic', 16, 20],
  ['grand', 'Grand', 24, 36],
  ['statement', 'Statement', 40, 60],
];
const stillOurs = (sizes) =>
  Array.isArray(sizes) &&
  sizes.length === OUR_SIZES.length &&
  OUR_SIZES.every(
    ([key, name, width, height], i) =>
      sizes[i]._key === `size-${key}` &&
      sizes[i].name === name &&
      sizes[i].width === width &&
      sizes[i].height === height,
  );

/** Far, close and in between, from one sitting, in the order they hang. */
const ON_THE_WALL = [
  ['5071714f', 'A small figure in a red skirt in a wide ploughed field'],
  ['76d888be', 'A smiling woman with long fair hair and bangs, in warm light'],
  ['a65e79d5', 'A woman in a white blouse and a rust red skirt kneels in tall dry grass'],
].map(([file, alt], i) => picture(file, alt, { _key: `wall-${i + 1}` }));

const onlyTheOldOne = (photos) =>
  Array.isArray(photos) && photos.length === 1 && holds('044a7b34')(photos[0]);

export const EDITS = {
  siteSettings: [[['navItems', 'nav-wall', 'href'], '/#wall', WALL]],
  homePage: [[['pageBuilder', 'home-wall', 'cta', 'href'], '/contact/', WALL]],
  'page-sessions': [
    [heirlooms('eyebrow'), 'What you keep', 'Wall art and albums'],
    [heirlooms('pieces', 'piece-wall', 'photos'), onlyTheOldOne, ON_THE_WALL],
    [heirlooms('sizes'), stillOurs, EMPTY],
  ],
};

export function specFor(doc) {
  const edits = EDITS[doc?._id?.replace(/^drafts\./, '')];
  return edits ? { edits } : null;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  await runEdits({
    name: 'finish-wall',
    query: '*[_id in $ids]',
    params: { ids: Object.keys(EDITS).flatMap((id) => [id, `drafts.${id}`]) },
    specFor,
  });
}
