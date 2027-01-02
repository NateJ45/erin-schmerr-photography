// =============================================================================
// finish-links.mjs - the menu and the home page lead to the page people mean (2027-01-02)
// =============================================================================
// Two first-time visitors pressed "Sessions" in the menu and slid down the home page. The page
// that answers them, /sessions/, was only in the footer. This moves the stored links there.
//
// IT NEVER OVERWRITES HER. Each edit names the address it expects to find; a link that goes
// anywhere else has been changed since, so it is left alone and listed. Running it twice changes
// nothing. The rules are scripts/lib/page-edits.mjs.
//
//   node scripts/finish-links.mjs                                   # the plan, nothing written
//   NCS_PRODUCTION_WRITE=yes node scripts/finish-links.mjs --apply  # backs up, then writes
//
// The site is built from what is stored, so start a deploy after it. The same links in the built-in
// menu and home page (no Site settings, no Home document) are in src/lib/siteSettings.ts and
// src/data/defaultSections.ts.
// =============================================================================
import { pathToFileURL } from 'node:url';
import { runEdits } from './lib/page-edits.mjs';

export const EDITS = {
  siteSettings: [[['navItems', 'nav-sessions', 'href'], '/#work', '/sessions/']],
  homePage: [[['pageBuilder', 'home-meet', 'primaryCta', 'href'], '/#work', '/sessions/']],
};

export function specFor(doc) {
  const edits = EDITS[doc?._id?.replace(/^drafts\./, '')];
  return edits ? { edits } : null;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  await runEdits({
    name: 'finish-links',
    query: '*[_id in $ids]',
    params: { ids: Object.keys(EDITS).flatMap((id) => [id, `drafts.${id}`]) },
    specFor,
  });
}
