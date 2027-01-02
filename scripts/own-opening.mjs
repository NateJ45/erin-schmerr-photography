// =============================================================================
// own-opening.mjs - the home's opening with Erin's own photographs: ready, and off (2027-01-02)
// =============================================================================
// The opening shows licence-free pictures of families until her originals arrive
// (src/lib/stand-ins.ts). This is the second version: four pairs of her own outdoor portraits,
// one sitting or one mood to a pair. They are hers, and nobody in them is a family, so which one
// opens the site is a choice for a person. NOTHING RUNS THIS BY ITSELF.
//
// The quieter picture stands on the left and the closer one on the right, so the three tall words
// on the seam never cross a face. Crops and focal points are the ones in finish-pictures.mjs.
//
//   node scripts/own-opening.mjs                                          # the plan only
//   NCS_PRODUCTION_WRITE=yes node scripts/own-opening.mjs --apply         # her own photographs
//   NCS_PRODUCTION_WRITE=yes node scripts/own-opening.mjs --back --apply  # the stand-ins again
//
// Either way it backs up first, and a pair she has chosen or changed herself is left alone. Start
// a deploy afterwards. The same can be done by hand: Home page, the opening, "Photo pairs".
// =============================================================================
import { pathToFileURL } from 'node:url';
import { picture } from './finish-pictures.mjs';
import { EMPTY, runEdits } from './lib/page-edits.mjs';

const pair = (key, left, right) => ({
  _key: `own-${key}`,
  _type: 'photoPair',
  left: picture(...left),
  right: picture(...right),
});

export const OWN_PAIRS = [
  pair(
    'autumn',
    ['a65e79d5', 'A woman in a white blouse and a rust red skirt kneels in tall dry grass'],
    ['76d888be', 'A smiling woman with long fair hair and bangs, in warm light'],
  ),
  pair(
    'station',
    ['dd7858b8', 'A woman in a bright patterned maxi dress sits on a yellow rail cart'],
    ['a7c6c36e', 'A woman in a bright patterned maxi dress sits on a porch by a pink door'],
  ),
  pair(
    'pines',
    ['329b08af', 'A woman in an embroidered dress holds a pine branch on a forest path'],
    ['044a7b34', 'A woman in an embroidered dress sits on a chair far down a pine path'],
  ),
  pair(
    'street',
    ['5071714f', 'A woman in a rust red skirt stands in a wide open field'],
    ['22b99d32', 'A woman in a short white dress on a brick street'],
  ),
];

const PAIRS = ['pageBuilder', 'home-hero', 'pairs'];

/** What to change on the home page: her pairs in, or (back) out again. */
export const specFor = (back) => () => ({
  edits: [back ? [PAIRS, OWN_PAIRS, EMPTY] : [PAIRS, EMPTY, OWN_PAIRS]],
});

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  await runEdits({
    name: 'own-opening',
    query: '*[_id in $ids]',
    params: { ids: ['homePage', 'drafts.homePage'] },
    specFor: specFor(process.argv.includes('--back')),
  });
}
