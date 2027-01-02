// =============================================================================
// finish-share-photos.mjs - the photographs on a shared link, chosen and centred (2027-01-02)
// =============================================================================
// The share card (scripts/lib/og-card.mjs) shows two photographs side by side: on every page the
// pair in Site settings, on a story its own first two. This puts the first pair in Site settings:
// two of Erin's own from one sitting outdoors, the close, smiling one first, because some apps
// show only the middle of the card.
//
// It also sets the focal point or the crop on three second photographs, which the tall frame cut
// badly: a head at the edge, a magazine's name in half. The files are not touched, and each can
// be dragged or taken off in the Studio at any time.
//
// IT NEVER OVERWRITES HER. A pair she has chosen, a picture she has swapped, a crop or a focal
// point she has set is left alone. Running it twice changes nothing. The rules are
// scripts/lib/page-edits.mjs.
//
//   node scripts/finish-share-photos.mjs                                   # the plan only
//   NCS_PRODUCTION_WRITE=yes node scripts/finish-share-photos.mjs --apply  # backs up, then writes
//
// Site settings must already have the field (deploy first), and the cards are drawn while the
// site builds, so start a deploy after it.
// =============================================================================
import { pathToFileURL } from 'node:url';
import { cropOf, focusOf, holds, picture } from './finish-pictures.mjs';
import { EMPTY, runEdits } from './lib/page-edits.mjs';

export const PAIR = { shareLeft: picture('76d888be'), shareRight: picture('a65e79d5') };

/** By story: the photo's key, the picture it was looked at with, and what to set on it. */
export const SECOND_PHOTOS = {
  // She lies on the rug; the middle of the picture leaves her face out.
  'ig-story-valentine-1970s': ['96f928c7388f', 'd3059f9d', 'hotspot', focusOf([0.36, 0.56])],
  // His head and the magazine's name, both whole.
  'ig-story-just-ken': ['e9f344456991', '895ee91a', 'hotspot', focusOf([0.42, 0.35])],
  // A magazine's name at the top edge and its small print at the foot, as on the story's cover.
  'ig-story-taking-up-space': [
    'bfc11282d49d',
    '499b70be',
    'crop',
    cropOf({ top: 0.055, bottom: 0.035 }),
  ],
};

export function specFor(doc) {
  const id = doc?._id?.replace(/^drafts\./, '');
  if (id === 'siteSettings') return { edits: [[['sharePhotos'], EMPTY, PAIR]] };
  const second = SECOND_PHOTOS[id];
  if (!second) return null;
  const [key, file, field, value] = second;
  const photo = doc.photos?.find((p) => p?._key === key);
  return holds(file)(photo) ? { edits: [[['photos', key, field], EMPTY, value]] } : null;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  await runEdits({
    name: 'finish-share-photos',
    query: '*[_id in $ids]',
    params: {
      ids: ['siteSettings', ...Object.keys(SECOND_PHOTOS)].flatMap((id) => [id, `drafts.${id}`]),
    },
    specFor,
  });
}
