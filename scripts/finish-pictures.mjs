// =============================================================================
// finish-pictures.mjs - crops, focal points, and the right picture for the words (2027-01-01)
// =============================================================================
// Her photographs on the site are copies from Instagram until she sends the originals, and some
// carry what Instagram needed: white bars down the sides of an upright picture, a sliver of the
// next slide, half a magazine's name. Several pages also held whichever picture came first: a
// party in costume for "Families", a man with his head cut off for "Digitals".
//
// This sets three things, all of them ordinary Studio settings she can change or clear:
//   1. Sanity's own CROP on every copy with a bar or a sliver. The file is untouched.
//   2. A FOCAL POINT (the Studio calls it the hotspot) on the face or the figure, so a picture
//      shown in another shape never loses a head.
//   3. A better picture of hers on the Sessions page, the booking page and the sitting guide.
//
// IT NEVER OVERWRITES HER. A picture that already has a crop or a focal point keeps it, and a
// place whose picture is not the one we expect is left alone and listed. Running it twice
// changes nothing. The rules are scripts/lib/page-edits.mjs.
//
//   node scripts/finish-pictures.mjs                                   # the plan
//   NCS_PRODUCTION_WRITE=yes node scripts/finish-pictures.mjs --apply  # backs up, then writes
//   node scripts/finish-pictures.mjs --file ci/sanity-snapshot.ndjson.gz --apply
//
// When she sends the originals, a new upload starts with no crop, so nothing here needs undoing.
// Deploy the schema first: it fills `guidePhotos`, which the Studio must already know.
// =============================================================================
import { pathToFileURL } from 'node:url';
import { EMPTY, runEdits } from './lib/page-edits.mjs';

// ---- What was measured on each file ----------------------------------------------------------
// Parts of the whole file, 0 to 1. The bars are 240 pixels of 1440; the crop takes four more, so
// no pale line is left at the edge.

const SIDES = { left: 0.1695, right: 0.1695 };
const TOP_AND_FOOT = { top: 0.1695, bottom: 0.1695 };
/** About eleven pixels of the next slide, down the left edge. */
const SLIVER = { left: 0.013 };

/** [the file, its crop, where the eye should go]. Every picture on the site that needs either. */
export const PICTURES = [
  // Mint
  ['22b99d3287efdaee00673fe3380909d8f8d4188a-1440x1440-jpg', SIDES, [0.577, 0.2]],
  ['42a6e4c35abf81bbdd1a3cf7a2ac56fea5640f5c-1440x1440-jpg', SIDES],
  ['4ead20f2173b6a73f82c4c50318c8fd82c6197d8-1440x1440-jpg', SIDES],
  ['9b8ad7766c31909abc394d4bb020e11f001a2cc2-1440x1440-jpg', SIDES],
  ['b8ef493c04463e46da340de142ff2d81e6c337dc-1440x1440-jpg', SIDES],
  ['cbb94181b71c47254d3b4765a00a2bdd28e2876d-1440x1440-jpg', SIDES, [0.617, 0.24]],
  ['f7bce8c3b7a2e550ac1ce585d18c43ae814437fc-1440x1440-jpg', SIDES],
  ['fda4a78cc6dd1f9ecb34136388fe55761f049e84-1440x1440-jpg', SIDES],
  // Lady Wing Shot
  ['48bbdc9e20402e9e617f3c1c1968d424b95a90d9-1440x1440-jpg', SIDES],
  ['5071714f08434301e9b4901621a6fb6aa1b634fb-1440x1440-jpg', SIDES, [0.53, 0.52]],
  ['76d888be6dc1bc1ea0b2c0fb2f17d2b100863682-1440x1440-jpg', SIDES, [0.54, 0.34]],
  ['9eabffdb1727547fca35a601f593b8af53c88669-1440x1440-jpg', SIDES],
  ['a65e79d5f5d1832e50c011b057e82a025c2444be-1440x1440-jpg', SIDES, [0.53, 0.53]],
  // A 1970s Valentine
  ['454025719c65ab13661ceaa06453f2d472dc5d79-1440x1440-jpg', SIDES],
  ['49f871464e237328819423c42eff502d1eb5c0f3-1440x1440-jpg', SIDES],
  ['95cc7bc9c7e5cc97dcf1a4ed6973f8f6d92e540b-1440x1440-jpg', SIDES],
  ['e14d50acf5bb10164001a8ebfb71476d07ca4648-1440x1440-jpg', SIDES, [0.52, 0.37]],
  ['d3059f9d5ddfecdfa852e571da236b973a50997a-1440x1440-jpg', TOP_AND_FOOT],
  ['d9ffb5510e52b03191a57648cf5fce0f0f9a47a6-1440x1440-jpg', TOP_AND_FOOT],
  // Pink 1960s
  ['35c31a51de701d0f18734ad7f6d3f85f00ddeaf4-1440x1440-jpg', SIDES],
  ['ffe95dd7ef0d58eef288c6b2ba07e7ce89695b5f-1440x1440-jpg', SIDES, [0.507, 0.66]],
  ['3ce07fea9fb4f3da64d0d8bfbe56cb3c4147d61d-1440x1440-jpg', null, [0.6, 0.4]],
  ['96e954c9ca53a3b45b7d5325ac05fadcb0871667-1440x1440-jpg', null, [0.55, 0.4]],
  ['a707cb65592c05af9a3cb1e8d8fcbbfd8525d9cc-1440x1440-jpg', null, [0.553, 0.177]],
  // Just Ken
  ['4085e5ba7685b443573ba88d9171d01e6ea405bc-1080x1350-jpg', SLIVER],
  ['275d94b8046151a34db45ddcaf9ed3de360b8a6a-1080x1350-jpg', SLIVER],
  ['7a88cc7b700912248aab09ebf37a05a471832b17-1080x1350-jpg', null, [0.56, 0.42]],
  ['0547839f0d67afc7247522b5713629f5513d384d-1080x1350-jpg', SLIVER, [0.654, 0.326]],
  // PhotoVogue: a page photographed with its bars
  ['88cdd2778d5b2a33e6a69e062caa9811ece6eb02-1440x1440-jpg', SIDES],
  [
    '9d6900abd3962866dd4da8121260fc1dcb39e3bd-1080x1350-jpg',
    { left: 0.0593, right: 0.05, bottom: 0.0334 },
  ],
  // The vintage dress
  ['d3c81f69d2edc61440c1081c35d7aa9ee5dbd220-1080x1350-jpg', null, [0.6, 0.19]],
  ['1246e556127ba3cfc0bcde7cd1268d398a2b2196-1080x1350-jpg', null, [0.523, 0.35]],
  ['044a7b34a623bbb5221c0e3be5c00dc7eb87814f-1080x1350-jpg', null, [0.723, 0.56]],
  ['142b51d01ec0e024392f8fb1f025e5bf616b2c54-1080x1350-jpg', null, [0.645, 0.33]],
  ['329b08af410c4d19fd6d3c616e385ede0bf566fc-1080x1349-jpg', null, [0.56, 0.3]],
  // A sixties look
  ['a7c6c36e89b3cb74726f51548a29e66149eb0c1c-1080x1350-jpg', null, [0.673, 0.44]],
  ['5485986b72ef74b012d25afad6a27f0715dac3ee-1080x1350-jpg', null, [0.585, 0.265]],
  ['26079e2eb32b56201957298f0bcb5dc727ca2e41-1080x1350-jpg', null, [0.45, 0.27]],
  ['dd7858b84722c036e83f21a55f65cef5351441d1-1080x1350-jpg', null, [0.5, 0.56]],
  // The other covers, and the About page
  ['89e44fc497a5bc621c7c1666ab80a4fd51b83f4d-1080x1350-jpg', null, [0.62, 0.55]],
  ['ce858e4c6e05d280b40acaa3aedc0419d3487628-1080x1350-jpg', null, [0.52, 0.36]],
  ['719a603c062a0aaf18b908dd1079457734987ea2-1080x1350-jpg', null, [0.64, 0.35]],
  ['898f65f91792769481299578c0a3a70e92ea2aa5-1080x1350-jpg', null, [0.66, 0.22]],
  ['29cba897d6dec25210cb15085ef13ef589993a92-1080x1350-jpg', null, [0.54, 0.48]],
  ['4852a6d931b6d09a64829bb965c53db6dbc96f36-1080x1350-jpg', null, [0.37, 0.216]],
  ['f02434aa2c751fc4dbab0b40ccba9aa0cdbb1560-1080x1350-jpg', null, [0.597, 0.235]],
  ['7f054f64b4cdb82661c9fb4fa75ed2c874f78265-1080x1343-jpg', null, [0.573, 0.283]],
  // Taking Up Space: one page cut from a spread, with 48 pixels of the facing page down its left
  ['80a2ac5b4cc36fdebf32c3dedd95a8a11bf79b33-1080x1344-jpg', { left: 0.046 }],
  ['4ec7facbf73640d370d3296dcf0b79f2f0e57ea8-1080x1350-jpg', null, [0.52, 0.27]],
  ['f86ca3b541a0c0404b7955e5a07d4efa6fc97084-1080x1350-jpg', null, [0.62, 0.48]],
  ['71c89d3edc3f69f61c398897b37707c418f2d0ce-1080x1620-jpg', null, [0.468, 0.376]],
  ['3aa143216d09830a574448176cc46a081cd7b174-1080x719-jpg', null, [0.45, 0.64]],
  ['476e7fa6408d8ed18791cb86df3e0a916d8c21bb-1080x1350-jpg', null, [0.6, 0.34]],
  ['793c551c1f315391249daec267f439b1f06aa6c3-1080x1350-jpg', null, [0.71, 0.51]],
];

const byFile = new Map(PICTURES.map(([file, crop, at]) => [`image-${file}`, { crop, at }]));

export const cropOf = (c) => ({
  _type: 'sanity.imageCrop',
  top: 0,
  bottom: 0,
  left: 0,
  right: 0,
  ...c,
});
/** The circle the Studio draws: about a third of the picture, centred on the face. */
export const focusOf = ([x, y]) => ({
  _type: 'sanity.imageHotspot',
  x,
  y,
  width: 0.3,
  height: 0.3,
});

// ---- The right picture for the words ---------------------------------------------------------

/** One of her pictures, with its description, its crop and its focal point. */
export function picture(start, alt, extra = {}) {
  const found = PICTURES.filter(([file]) => file.startsWith(start));
  if (found.length !== 1) throw new Error(`${start}: ${found.length} pictures start with that`);
  const [[file, crop, at]] = found;
  return {
    _type: 'image',
    asset: { _type: 'reference', _ref: `image-${file}` },
    alt,
    ...(crop ? { crop: cropOf(crop) } : {}),
    ...(at ? { hotspot: focusOf(at) } : {}),
    ...extra,
  };
}

/** True while the place still holds the picture we put there. */
export const holds = (start) => (value) => !!value?.asset?._ref?.startsWith(`image-${start}`);

const sessions = (...path) => ['pageBuilder', ...path];
const offer = (key) => sessions('sx-offers', 'offers', key, 'photo');
const WALL = sessions('sx-heirlooms', 'pieces', 'piece-wall', 'photos', 'wall-photo');

/** By document: [the place, what it must hold now, what it should hold]. */
export const PLACES = {
  'page-sessions': [
    // The opening's two photographs: far and near, from one warm session outdoors.
    [
      sessions('sx-opening', 'photo'),
      holds('e0c04697'),
      picture(
        'a65e79d5',
        'A woman in a white blouse and a rust red skirt kneels in tall dry grass',
      ),
    ],
    [
      sessions('sx-experience', 'photo'),
      holds('c477f75f'),
      picture('76d888be', 'A smiling woman with long fair hair and bangs, in warm light'),
    ],
    // Beside "How it goes".
    [
      sessions('sx-experience', 'steps', 'step-reveal', 'photo'),
      holds('f1eeb122'),
      picture(
        'd3c81f69',
        'A woman in a long embroidered white dress holds wildflowers on a path through pines',
      ),
    ],
    // Families held a costume party. She has sent no family yet, so the place waits for her
    // (a labelled stand-in, and a row under Home, "Still needed from you").
    [offer('offer-family'), holds('fa851886'), EMPTY],
    [
      offer('offer-portrait'),
      holds('329b08af'),
      picture(
        'a7c6c36e',
        'A woman in a bright patterned maxi dress sits on a porch by a pink door',
      ),
    ],
    [
      offer('offer-digitals'),
      holds('895ee91a'),
      picture('0547839f', 'A man in a patterned shirt leans on a tree deep in the woods'),
    ],
    [
      WALL,
      holds('a65e79d5'),
      picture(
        '044a7b34',
        'A woman in a long white dress sits on a chair far down a path of pines',
        {
          _key: 'wall-photo',
          hotspot: focusOf([0.74, 0.62]),
        },
      ),
    ],
    // The close, and the booking form's "Something else" card.
    [
      sessions('sx-close', 'photo'),
      holds('5fc1ee7a'),
      picture('22b99d32', 'A woman in a short white dress on a brick street'),
    ],
  ],
  contactPage: [
    [
      ['bookingPortrait'],
      EMPTY,
      picture('71c89d3e', 'Erin in a pink dress among tall dry grass, holding her camera'),
    ],
    [
      ['guidePhotos'],
      EMPTY,
      {
        cover: picture(
          '329b08af',
          'A woman in a long embroidered white dress holds wildflowers on a path through pines',
        ),
        wear: picture('5485986b', 'A woman in a long turquoise dress, one arm up on a porch post'),
        prepare: picture('5071714f', 'A small figure in a red skirt in a wide ploughed field'),
        expect: picture('3ce07fea', 'A woman in a long pink dress against weathered white siding'),
        after: picture('96e954c9', 'A close portrait of a woman with red waves on a dark ground'),
      },
    ],
  ],
  // Half of the magazine's name sat across the top of these two covers, and of the second figure
  // on About. Inside the stories the same pages are shown whole, so only these places are cropped.
  'ig-story-just-ken': [[['cover', 'crop'], EMPTY, cropOf({ top: 0.062 })]],
  'ig-story-taking-up-space': [[['cover', 'crop'], EMPTY, cropOf({ top: 0.045, bottom: 0.035 })]],
  aboutPage: [
    [['pageBuilder', 'about-process', 'figures', 'fig-2', 'crop'], EMPTY, cropOf({ top: 0.06 })],
  ],
};

// ---- Every document, every picture in it -----------------------------------------------------

/** Every stored picture in a document, with the path to it. */
export function* picturesIn(value, path = []) {
  if (!value || typeof value !== 'object') return;
  if (value.asset?._ref) yield [path, value];
  const inside = Array.isArray(value)
    ? value.map((x, i) => [x?._key ?? i, x])
    : Object.entries(value);
  for (const [step, x] of inside) yield* picturesIn(x, [...path, step]);
}

export function specFor(doc) {
  if (!doc?._id || doc._type?.startsWith('sanity.')) return null;
  const edits = [...(PLACES[doc._id.replace(/^drafts\./, '')] ?? [])];
  const covered = edits.map(([path]) => JSON.stringify(path).slice(0, -1));
  for (const [path, image] of picturesIn(doc)) {
    // A place above sets the whole picture, its crop and focal point included.
    const here = JSON.stringify(path).slice(0, -1);
    if (covered.some((c) => here === c || here.startsWith(`${c},`))) continue;
    const { crop, at } = byFile.get(image.asset._ref) ?? {};
    if (crop && !image.crop) edits.push([[...path, 'crop'], EMPTY, cropOf(crop)]);
    if (at && !image.hotspot) edits.push([[...path, 'hotspot'], EMPTY, focusOf(at)]);
  }
  return edits.length ? { edits } : null;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  await runEdits({
    name: 'finish-pictures',
    query: '*[references($files) || _id in $ids]',
    params: {
      files: [...byFile.keys()],
      ids: Object.keys(PLACES).flatMap((id) => [id, `drafts.${id}`]),
    },
    specFor,
  });
}
