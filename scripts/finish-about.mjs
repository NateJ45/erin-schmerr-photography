// scaffold-file: about
// =============================================================================
// finish-about.mjs - the About page opens with Erin (2027-01-02)
// =============================================================================
// The menu says "About, meet Erin", and the page's first screen showed two models and the line
// "Editorial and conceptual portraits". Now it shows Erin with her camera beside one of her
// photographs, her own sentence signed with her name, and a line that starts with families. Her
// portrait then stands at the top only, so her story gets a photograph of its own. The close
// asked for "the era or the story you have in mind"; now it asks who is in the picture.
//
// Every line this replaces was ours (scripts/set-about-sections.mjs), written from what she says
// in interviews, and so is every line it puts there: drafts for her to read. Her own sentences
// (the headline, "I never prioritize beauty standards", her story) stay word for word.
//
// IT NEVER OVERWRITES HER. Anything that no longer holds what we put there is left alone and
// listed. Running it twice changes nothing. The rules are scripts/lib/page-edits.mjs.
//
//   node scripts/finish-about.mjs                                   # the plan
//   NCS_PRODUCTION_WRITE=yes node scripts/finish-about.mjs --apply  # backs up, then writes
//   node scripts/finish-about.mjs --words --file ci/sanity-snapshot.ndjson.gz --apply
//
// --words leaves the photographs out: CI's content copy does not hold them. Deploy the schema
// first, because it fills `imageRight`, which the Studio must already know.
// =============================================================================
import { pathToFileURL } from 'node:url';
import { cropOf, focusOf, holds, picture } from './finish-pictures.mjs';
import { EMPTY, runEdits } from './lib/page-edits.mjs';
import { ABOUT_SECTIONS } from './set-about-sections.mjs';

/** What we put on the page in November, by block. */
const was = Object.fromEntries(ABOUT_SECTIONS.map((s) => [s._key, s]));
const at = (...path) => ['pageBuilder', ...path];

const line = (key, text) => ({
  _type: 'block',
  _key: key,
  style: 'normal',
  markDefs: [],
  children: [{ _type: 'span', _key: `${key}s`, marks: [], text }],
});

const PORTRAIT = '71c89d3e';

export const PHOTOS = [
  [
    at('about-hero', 'image'),
    holds('ce858e4c'),
    picture(PORTRAIT, 'Erin in a pink dress among tall dry grass, holding her camera'),
  ],
  [
    at('about-hero', 'imageRight'),
    EMPTY,
    // Cut close, so the figure is as near as Erin is beside her, and stands clear on a phone.
    picture(
      'dd7858b8',
      'A woman in a bright patterned 1960s dress sits on a rail cart by a yellow house',
      {
        crop: cropOf({ left: 0.14, right: 0.14, top: 0.28, bottom: 0.04 }),
        hotspot: focusOf([0.457, 0.62]),
      },
    ),
  ],
  [
    at('about-start', 'portrait'),
    holds(PORTRAIT),
    {
      _type: 'image',
      asset: {
        _type: 'reference',
        _ref: 'image-2876bf5f83b017cc6e15670b8fb2838d988c4b03-1080x1350-jpg',
      },
      alt: 'A woman in a long embroidered white dress sits on a blue chair in a pine wood, chin in hand',
      hotspot: focusOf([0.5, 0.45]),
    },
  ],
  // The same dress in the same wood stood further down the page. The fairy, whose place at the
  // top is Erin's now, stands there instead, beside the line that names the play.
  [
    at('about-process', 'figures', 'fig-4'),
    holds('1246e556'),
    {
      ...picture(
        '898f65f9',
        'A fairy with lavender hair and pale wings, her back to the camera, among leaves',
      ),
      _key: 'fig-4',
      caption: 'From A Midsummer Night’s Dream',
    },
  ],
];

const [beauty, vintage] = was['about-approach'].body;

export const WORDS = [
  [
    at('about-hero', 'headline'),
    was['about-hero'].headline,
    'I started photography because I was afraid of forgetting it all.',
  ],
  [at('about-hero', 'eyebrow'), was['about-hero'].eyebrow, 'Erin Schmerr'],
  [
    at('about-hero', 'subhead'),
    was['about-hero'].subhead,
    'I photograph families around Cincinnati and West Chester, Ohio, and make portraits that look as if they came from another decade.',
  ],
  [
    at('about-approach', 'body'),
    was['about-approach'].body,
    [
      line(
        'about-approach-0',
        'With families I work outdoors or in your own home, and nobody has to sit still.',
      ),
      line(
        beauty._key,
        'I never prioritize beauty standards. My editorial shoots start from a decade, a book or a film: Tuck Everlasting, A Midsummer Night’s Dream, a 1950s Halloween party at home.',
      ),
      vintage,
    ],
  ],
  [
    at('about-process', 'figures', 'fig-1', 'caption'),
    'From American Sign Museum',
    'At the American Sign Museum',
  ],
  [at('about-cta', 'eyebrow'), was['about-cta'].eyebrow, EMPTY],
  [at('about-cta', 'heading'), was['about-cta'].heading, 'Tell me who’s in the picture.'],
  [
    at('about-cta', 'body'),
    was['about-cta'].body,
    'Your family, your senior, or you in another decade.\nWe’ll talk it through first.',
  ],
];

export function specFor(doc, { photos = true } = {}) {
  if (doc?._id?.replace(/^drafts\./, '') !== 'aboutPage') return null;
  return { edits: photos ? [...PHOTOS, ...WORDS] : WORDS };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const photos = !process.argv.includes('--words');
  await runEdits({
    name: 'finish-about',
    query: '*[_id in ["aboutPage", "drafts.aboutPage"]]',
    specFor: (doc) => specFor(doc, { photos }),
  });
}
