// scaffold-file: sessions
// =============================================================================
// finish-sessions.mjs - the Sessions page's parts in the order people ask (2027-01-02)
// =============================================================================
// Two first-time visitors opened /sessions/ to find their own kind of session and its price. Both
// came after five steps of "how it goes". The page now answers in the order they asked: who it is
// for, what it costs, then how it goes, the wall, the questions and the ask. The closing heading
// also loses "Begin", a word in handwriting that looked like a link and was none.
//
// IT NEVER OVERWRITES HER. The parts move only while they stand exactly as we left them; a part
// she has added, taken away or moved means the order is hers, so it is left alone and listed.
// Nothing inside a part changes but that one word. Running it twice changes nothing. The rules
// are scripts/lib/page-edits.mjs.
//
//   node scripts/finish-sessions.mjs                                   # the plan, nothing written
//   NCS_PRODUCTION_WRITE=yes node scripts/finish-sessions.mjs --apply  # backs up, then writes
//
// The site is built from what is stored, so start a deploy after it.
// =============================================================================
import { pathToFileURL } from 'node:url';
import { runEdits } from './lib/page-edits.mjs';

export const WAS = [
  'sx-opening',
  'sx-experience',
  'sx-offers',
  'sx-investment',
  'sx-heirlooms',
  'sx-team',
  'sx-questions',
  'sx-close',
];
export const IS = [
  'sx-opening',
  'sx-offers',
  'sx-investment',
  'sx-experience',
  'sx-heirlooms',
  'sx-team',
  'sx-questions',
  'sx-close',
];

const standsAs = (order) => (parts) => (parts ?? []).map((p) => p?._key).join() === order.join();

/** The same parts in the new order, the closing one without our own "Begin". */
function arranged(parts) {
  return IS.map((key) => parts.find((p) => p._key === key)).map((part) => {
    if (part._key !== 'sx-close' || part.word !== 'Begin') return part;
    const { word: _ours, ...rest } = part;
    return rest;
  });
}

export function specFor(doc) {
  if (doc?._id?.replace(/^drafts\./, '') !== 'page-sessions') return null;
  const parts = doc.pageBuilder;
  const ours = standsAs(WAS)(parts) || standsAs(IS)(parts);
  // Any other order is hers: `IS` never equals it, so the plan lists it as left alone.
  return { edits: [[['pageBuilder'], standsAs(WAS), ours ? arranged(parts) : IS]] };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  await runEdits({
    name: 'finish-sessions',
    query: '*[_id in $ids]',
    params: { ids: ['page-sessions', 'drafts.page-sessions'] },
    specFor,
  });
}
