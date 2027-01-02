// =============================================================================
// finish-booking.mjs - the booking page's stored half (2027-01-02)
// =============================================================================
// Two first-time visitors tried the booking form. The page itself is code; three things it shows
// are stored:
//   1. the "Creative" photograph. It is chosen once, on the Sessions page, and the booking page
//      shows it on the card and beside the form. The one there was half a lit shop sign, and at
//      card size the letters were all anybody saw. This one is a face, from "A Midsummer
//      Night's Dream";
//   2. what a search result says about the page, in the names the page now uses;
//   3. the privacy page's date: its words changed on 2 January 2027, with the list for mini dates.
//
// IT NEVER OVERWRITES HER. Each edit names what it expects to find; anything that reads otherwise
// has been changed since, so it is left alone and listed. Running it twice changes nothing. The
// rules are scripts/lib/page-edits.mjs.
//
//   node scripts/finish-booking.mjs                                   # the plan, nothing written
//   NCS_PRODUCTION_WRITE=yes node scripts/finish-booking.mjs --apply  # backs up, then writes
//
// The site is built from what is stored, so start a deploy after it.
// =============================================================================
import { pathToFileURL } from 'node:url';
import { focusOf, holds } from './finish-pictures.mjs';
import { runEdits } from './lib/page-edits.mjs';

const CREATIVE = {
  _type: 'image',
  asset: {
    _type: 'reference',
    _ref: 'image-df9eb0373a4e3f2d3db3d0cfd135295dce9f8fbc-1080x1350-jpg',
  },
  alt: 'A woman with violet hair and pale wings looks back over her shoulder, deep in green leaves',
  hotspot: focusOf([0.61, 0.25]),
};

export const EDITS = {
  'page-sessions': [
    [
      ['pageBuilder', 'sx-offers', 'offers', 'offer-creative', 'photo'],
      holds('f86ca3b5'),
      CREATIVE,
    ],
  ],
  contactPage: [
    [
      ['seoDescription'],
      'Reserve a complimentary, no-obligation consultation with Erin Schmerr for family, portrait or model and creative sittings in Cincinnati and West Chester, Ohio.',
      'Book a complimentary consultation with Erin Schmerr for families, portraits and creative sessions, outdoors or at home, in Cincinnati and West Chester, Ohio.',
    ],
  ],
  privacyPage: [[['lastUpdated'], '2027-01-01', '2027-01-02']],
};

export function specFor(doc) {
  const edits = EDITS[doc?._id?.replace(/^drafts\./, '')];
  return edits ? { edits } : null;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  await runEdits({
    name: 'finish-booking',
    query: '*[_id in $ids]',
    params: { ids: Object.keys(EDITS).flatMap((id) => [id, `drafts.${id}`]) },
    specFor,
  });
}
