// scaffold-file: press
// =============================================================================
// finish-press.mjs - three printed pages, cut free of their screenshots (2027-01-02)
// =============================================================================
// /press/ shows every printed page whole and large. Three of the pictures were screenshots with
// something around the page: an Instagram "Cover reveal" card, a white margin, a website's menu.
// This sets Sanity's own crop on them, measured at the edge of the page itself. The files are not
// touched, and the crop can be dragged or taken off in the Studio at any time.
//
// IT NEVER OVERWRITES HER. A picture she has swapped or already cropped is left alone. Running
// it twice changes nothing. The rules are scripts/lib/page-edits.mjs.
//
//   node scripts/finish-press.mjs                                   # the plan, nothing written
//   NCS_PRODUCTION_WRITE=yes node scripts/finish-press.mjs --apply  # backs up, then writes
//
// The site is built from what is stored, so start a deploy after it.
// =============================================================================
import { pathToFileURL } from 'node:url';
import { holds } from './finish-pictures.mjs';
import { EMPTY, runEdits } from './lib/page-edits.mjs';

/** The picture each was measured on, and how much of it lies outside the page. */
export const PAGES = {
  'ig-publication-cornerstone-mouth-2026': [
    '0eb360d2',
    { top: 0.1607, bottom: 0.1367, left: 0.1778, right: 0.188 },
  ],
  'ig-publication-fienfh-2023': [
    'e5770d80',
    { top: 0.0489, bottom: 0.0511, left: 0.1222, right: 0.1278 },
  ],
  'ig-publication-canvasrebel-2022': [
    '1cdbc135',
    { top: 0.1667, bottom: 0, left: 0.0481, right: 0.0481 },
  ],
};

export function specFor(doc) {
  const page = PAGES[doc?._id?.replace(/^drafts\./, '')];
  if (!page || !holds(page[0])(doc.tearSheet)) return null;
  return { edits: [[['tearSheet', 'crop'], EMPTY, { _type: 'sanity.imageCrop', ...page[1] }]] };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  await runEdits({
    name: 'finish-press',
    query: '*[_id in $ids]',
    params: { ids: Object.keys(PAGES).flatMap((id) => [id, `drafts.${id}`]) },
    specFor,
  });
}
