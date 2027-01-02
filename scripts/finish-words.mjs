// =============================================================================
// finish-words.mjs - the seeded stand-ins become finished words (2027-01-01)
// =============================================================================
// Home, Sessions, the Booking page and the privacy date still held the words we seeded:
// "Placeholder: ...", "$[price]", and claims nobody has confirmed (a studio, a hair and makeup
// team, a big-screen reveal, framing). This writes the drafts in Erin's voice, made only from
// what she confirmed on 2026-12-02, and switches off what she has not: those items keep their
// words in the Studio and wait under Home, "Still needed from you" (src/lib/still-needed.ts).
//
// IT NEVER OVERWRITES HER. Every edit names the words it expects to find. A field that says
// anything else has been edited since, so it is left alone and listed at the end. Running it
// twice changes nothing. A draft that is open in the Studio gets the same edits, so publishing
// it later cannot bring the old words back.
//
//   node scripts/finish-words.mjs                                   # the plan, nothing written
//   NCS_PRODUCTION_WRITE=yes node scripts/finish-words.mjs --apply  # backs up, then writes
//   node scripts/finish-words.mjs --file ci/sanity-snapshot.ndjson.gz --apply
//                                                                   # the same edits, in a file
//
// The documents it touches are written verbatim to ../_backups/ first. Undo:
// `npm run restore:doc`, or the file itself. Deploy the schema before running it: it sets
// boxes ("I offer this", "This step is right") the Studio must already know.
// =============================================================================
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { gunzipSync, gzipSync } from 'node:zlib';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');

/** Nothing stored there yet. As the last argument of an edit: clear the field. */
const EMPTY = undefined;
/** The words to expect when more than one version is about (live, and the older CI snapshot). */
const any = (...values) => ({ any: values });
const image = (ref, alt, extra = {}) => ({
  _type: 'image',
  asset: { _type: 'reference', _ref: ref },
  alt,
  ...extra,
});

// ---- The edits: [path, the words expected now, the words to write] ---------------------------
// A path step is a field name, the _key of an array item, or a number.

const hero = ['pageBuilder', 'home-hero'];
const meet = ['pageBuilder', 'home-meet'];
const session = ['pageBuilder', 'home-session'];
const minis = ['pageBuilder', 'home-minis'];
const wall = ['pageBuilder', 'home-wall'];

const HOME = [
  [
    [...hero, 'line'],
    'Placeholder: what you photograph, and where (West Chester and Cincinnati, Ohio).',
    'I photograph families around Cincinnati and West Chester, Ohio, outdoors or at home.',
  ],
  [
    [...meet, 'lead'],
    'Placeholder: one sentence on the photographs you make for families.',
    'I make family photographs that look like they were found in an old album.',
  ],
  [
    [...meet, 'paragraphs'],
    [
      'Placeholder: where sessions happen and how you work with children.',
      'Placeholder: what happens afterwards, the viewing, the prints and the album.',
    ],
    [
      'We meet outdoors or in your own home, around Cincinnati and West Chester. Nobody has to sit still.',
      'Afterwards we look through the photographs together, and you choose the ones for your walls and your album.',
    ],
  ],
  [
    // Her own portrait, already on the About page; "Meet Erin" showed a stock picture.
    [...meet, 'portrait'],
    EMPTY,
    image(
      'image-71c89d3edc3f69f61c398897b37707c418f2d0ce-1080x1620-jpg',
      'Erin in a pink dress among tall dry grass, holding her camera',
      { hotspot: { _type: 'sanity.imageHotspot', x: 0.47, y: 0.38, width: 0.5, height: 0.4 } },
    ),
  ],
  [
    [...session, 'intro'],
    'Placeholder: a sentence on scrolling through one whole session.',
    'Outdoors or at home, at your family’s pace.',
  ],
  // The same three names as the Sessions page, so each row finds its price there.
  [[...session, 'sessions', 'family', 'name'], 'Family', 'Families'],
  [
    [...session, 'sessions', 'family', 'note'],
    'Placeholder: length and light',
    'Outdoors, or in your home',
  ],
  [[...session, 'sessions', 'family', 'price'], 'from $[price]', EMPTY],
  [[...session, 'sessions', 'little', 'name'], 'Little ones', 'Portraits'],
  [
    [...session, 'sessions', 'little', 'note'],
    'Placeholder: at their pace',
    'For a senior year, a birthday, or just because',
  ],
  [[...session, 'sessions', 'little', 'price'], 'from $[price]', EMPTY],
  [[...session, 'sessions', 'signature', 'name'], 'Signature fine art', 'Creative'],
  [
    [...session, 'sessions', 'signature', 'note'],
    'Placeholder: styled, planned together',
    'A decade, a book or a film, made into a photograph',
  ],
  [[...session, 'sessions', 'signature', 'price'], 'from $[price]', EMPTY],
  [
    [...minis, 'intro'],
    'Placeholder: how long a mini is and how often they run.',
    'I run mini sessions on a few dates a year.',
  ],
  [
    [...wall, 'body'],
    'Placeholder: a sentence on the viewing, the framed prints and the album.',
    'At your viewing we look through everything together, and you choose what goes on the wall and what goes in the album.',
  ],
];

const opening = ['pageBuilder', 'sx-opening'];
const steps = ['pageBuilder', 'sx-experience', 'steps'];
const offers = ['pageBuilder', 'sx-offers', 'offers'];
const family = [...offers, 'offer-family'];
const creative = [...offers, 'offer-creative'];
const price = ['pageBuilder', 'sx-investment'];
const heirlooms = ['pageBuilder', 'sx-heirlooms'];
const questions = ['pageBuilder', 'sx-questions'];
const close = ['pageBuilder', 'sx-close'];
/** The words of an answer's first paragraph. */
const answer = (key) => [...questions, 'items', key, 'answer', 0, 'children', 0, 'text'];

const SESSIONS = [
  [
    [...opening, 'intro'],
    'Portraits for families, faces and creative work in Cincinnati and West Chester, planned with you from the first call to the frame on your wall.',
    'Portraits for families, and for anyone with a picture in mind, around Cincinnati and West Chester. Outdoors, or in your own home.',
  ],

  // How it goes
  [
    ['pageBuilder', 'sx-experience', 'intro'],
    'Six steps from the first conversation to the portrait on your wall. You are looked after at every one of them.',
    'From the first conversation to the portrait on your wall.',
  ],
  [[...steps, 'step-consult', 'title'], 'The consultation call', 'The consultation'],
  [[...steps, 'step-style', 'title'], 'Style guide and wardrobe', 'What to wear'],
  [
    [...steps, 'step-style', 'body'],
    'I send you a style guide and we plan the wardrobe together, down to the era, the colours and the props. I have a few vintage pieces of my own.',
    'Start with my sitting guide, then we plan the clothes together, down to the colors and, if you like, the decade. I have a few vintage pieces of my own.',
  ],
  [[...steps, 'step-hair', 'confirmed'], EMPTY, false],
  [
    [...steps, 'step-sitting', 'body'],
    'Then we shoot, slowly. I direct every pose and every turn of the head, so you never have to wonder what to do with your hands.',
    'We take our time. I’ll tell you where to stand and where to look, so you never have to wonder what to do with your hands.',
  ],
  [[...steps, 'step-reveal', 'title'], 'The reveal', 'The viewing'],
  [
    [...steps, 'step-reveal', 'body'],
    'You come back and see your portraits for the first time, large, on a big screen, with no rush and nobody else in the room. Then you choose the ones you cannot live without.',
    'We meet to look at your portraits together, with no rush, and you choose the ones you want for your walls and your album.',
  ],
  [[...steps, 'step-delivered', 'title'], 'Framed art, delivered', 'Made to keep'],
  [
    [...steps, 'step-delivered', 'body'],
    'Your prints, albums and wall art are finished, framed and brought to you, ready to hang.',
    'The portraits you chose become wall art or an heirloom album, made to be handed down.',
  ],

  // The sessions
  [['pageBuilder', 'sx-offers', 'heading'], 'Three ways in', 'Who is it for?'],
  [[...family, 'name'], 'Portrait and family', 'Families'],
  [
    [...family, 'includes'],
    [
      'The consultation call and a style guide',
      'Wardrobe planning together',
      'Hair and makeup',
      'The sitting, outdoors, on a set or somewhere that means something to you',
      'Your reveal, in person',
      'Wall art and albums, chosen at the reveal',
    ],
    [
      'The consultation and my sitting guide',
      'Planning the clothes together',
      'The sitting, outdoors or in your own home',
      'Your viewing, where we look at them together',
      'Wall art and albums, chosen at your viewing',
    ],
  ],
  [
    [...creative, 'kicker'],
    'For models, artists and brands',
    'For models, artists and anyone with an idea',
  ],
  [
    [...creative, 'line'],
    'Editorial and conceptual work that starts from a decade, a book or a film, for your book, your agency or your own project. Placeholder: Erin sets the looks, hours, images, turnaround and usage for each tier.',
    'Work that starts from a decade, a book or a film: for your portfolio, for a magazine, or for the joy of it.',
  ],
  [[...creative, 'tiersConfirmed'], EMPTY, false],
  [[...creative, 'tiers', 'tier-test', 'name'], 'Test', 'One look'],
  [[...offers, 'offer-digitals', 'confirmed'], EMPTY, false],

  // The price
  [[...price, 'eyebrow'], 'Investment', 'Price'],
  [[...price, 'heading'], 'A note on investment', 'A note on price'],
  [
    [...price, 'body', 0, 'children', 0, 'text'],
    'I would rather you know how this works before we meet. The session fee holds your date and covers the planning and the sitting itself. Your art is chosen separately, at the reveal, once you have seen your portraits and know which ones you want on your walls.',
    'I would rather you know how this works before we meet. Every session has a starting price. Your wall art and your album are chosen afterwards, at your viewing, once you have seen the photographs.',
  ],
  [
    [...price, 'body', 1, 'children', 0, 'text'],
    'Nobody is ever asked to buy something they do not love, and we talk it all through on the consultation call.',
    'We talk it all through at the consultation, before you book anything.',
  ],
  [
    [...price, 'feeNote'],
    'Covers the planning and the sitting. Your art is chosen separately, at the reveal.',
    EMPTY,
  ],
  [
    [...price, 'financingNote'],
    'Placeholder: a line on payment plans, if Erin offers them.',
    EMPTY,
  ],

  // Wall art and albums
  [
    [...heirlooms, 'intro'],
    'Your portraits are made to leave the phone. I would rather print one picture you love than send you a hundred you never open. Placeholder: the sizes, papers and finishes until Erin confirms her print menu.',
    'Your portraits are made to leave the phone. I would rather print one picture you love than send you a hundred you never open.',
  ],
  [[...heirlooms, 'sizesConfirmed'], EMPTY, false],
  [[...heirlooms, 'pieces', 'piece-wall', 'name'], 'The framed portrait', 'On your wall'],
  [
    [...heirlooms, 'pieces', 'piece-wall', 'body'],
    'Printed, framed and brought to your door ready to hang, in the size that suits the wall.',
    'Your favorite portrait, made as wall art in the size that suits the room.',
  ],
  [
    [...heirlooms, 'pieces', 'piece-album', 'body'],
    'Your story in the order it was shot, bound to be handed down.',
    'The rest of the day in order, bound to be handed down.',
  ],
  ...[
    ['piece-wall', 'wall-paper'],
    ['piece-wall', 'wall-frame'],
    ['piece-wall', 'wall-finish'],
    ['piece-album', 'album-pages'],
    ['piece-album', 'album-size'],
    ['piece-album', 'album-cover'],
  ].map(([piece, spec]) => [
    [...heirlooms, 'pieces', piece, 'specs', spec, 'value'],
    'Placeholder',
    EMPTY,
  ]),

  // Questions
  [
    [...questions, 'worries', 'worry-photos', 'reply'],
    'Almost everyone tells me that on the first call. I direct every pose and every turn of the head, so you never have to guess, and some of my favourite portraits are of people who swore they were not photogenic.',
    'Lots of people feel that way. I’ll tell you where to stand and where to look, one small change at a time.',
  ],
  [
    [...questions, 'worries', 'worry-wear', 'reply'],
    'That part is my job. You get a style guide, we plan the wardrobe together, and I have a few vintage pieces of my own.',
    'Start with the sitting guide, then we plan it together. I have a few vintage pieces of my own, too.',
  ],
  [
    answer('faq-2'),
    'Outdoors, on a set, or somewhere that means something to you. A few favorites: the American Sign Museum, graffiti alley in Oakley, and the woods at golden hour.',
    'Outdoors, or in your own home. A few favorites: the American Sign Museum, graffiti alley in Oakley, and Sharon Woods when the leaves turn.',
  ],
  [
    [...questions, 'items', 'faq-3', 'question'],
    'How long until I see my photos?',
    'How do I see my photographs?',
  ],
  [
    answer('faq-3'),
    'Placeholder: how many days or weeks.',
    'We sit down together to look at them, and you choose the ones you want for your walls or an album.',
  ],
  [
    answer('faq-4'),
    'Placeholder: prints, albums and wall art.',
    'Yes. Wall art and heirloom albums, chosen together at your viewing.',
  ],
  [
    answer('faq-5'),
    'Placeholder: send a message and we find a date.',
    'Start with a consultation. Tell me who it is for, and we find a date from there.',
  ],

  // The close
  [
    [...close, 'body'],
    'Tell me who the portrait is for and the story you have in mind. We will plan the rest together on a call.',
    'Tell me who the portrait is for and what you picture. We will plan the rest together.',
  ],
  [[...close, 'replyNote'], 'Placeholder: how soon Erin replies.', EMPTY],
];

/** A third session, so one person has somewhere to go that is not "Families" or "Creative". */
const PORTRAITS = {
  _key: 'offer-portrait',
  _type: 'sessionOffer',
  confirmed: true,
  kicker: 'For seniors, birthdays and anyone who keeps putting it off',
  name: 'Portraits',
  line: 'For one person: a senior year, a birthday, or no reason at all. We plan the clothes and the place together, and I guide you the whole way.',
  photo: image(
    'image-329b08af410c4d19fd6d3c616e385ede0bf566fc-1080x1349-jpg',
    'A woman in a long embroidered white dress holds wildflowers on a path through pines',
  ),
  includes: [
    'The consultation and my sitting guide',
    'Planning the clothes together',
    'The sitting, outdoors, at home or somewhere you love',
    'Your viewing, where we look at them together',
  ],
  fromLabel: 'Sessions from',
};

const BOOKING = [
  [
    ['postInquiryRoadmap', 'consult-sitting', 'body'],
    any(
      'Unhurried and guided the whole way, in the studio or out on location, so all you have to do is be yourself.',
      'Unhurried and guided the whole way, in the studio or on location, so all you have to do is be yourself.',
    ),
    'Unhurried and guided the whole way, outdoors or in your own home, so all you have to do is be yourself.',
  ],
];

/** The starter's own date; the policy's words were last changed with this. */
const PRIVACY = [[['lastUpdated'], '2025-06-01', '2027-01-01']];

export const EDITS = [
  { id: 'homePage', edits: HOME },
  {
    id: 'page-sessions',
    edits: SESSIONS,
    insert: { after: [...offers, 'offer-family'], item: PORTRAITS },
  },
  { id: 'contactPage', edits: BOOKING },
  { id: 'privacyPage', edits: PRIVACY },
];

// ---- Pure: what a document would change ------------------------------------------------------

const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const isKey = (parent, step) => Array.isArray(parent) && typeof step === 'string';

/** The value at a path, and whether its parent exists at all. */
export function read(doc, path) {
  let parent = doc;
  for (const step of path.slice(0, -1)) {
    parent = isKey(parent, step) ? parent.find((x) => x?._key === step) : parent?.[step];
    if (parent === undefined || parent === null) return { found: false, value: undefined };
  }
  const last = path[path.length - 1];
  const value = isKey(parent, last) ? parent.find((x) => x?._key === last) : parent[last];
  return { found: true, value };
}

/** The same path in Sanity's patch syntax. */
export const patchPath = (doc, path) => {
  let out = '';
  let parent = doc;
  for (const step of path) {
    if (isKey(parent, step)) out += `[_key=="${step}"]`;
    else if (typeof step === 'number') out += `[${step}]`;
    else out += `${out ? '.' : ''}${step}`;
    parent = isKey(parent, step) ? parent.find((x) => x?._key === step) : parent?.[step];
  }
  return out;
};

/** One document's plan: what to set, clear and insert, what is done already, what was edited. */
export function plan(doc, { edits, insert }) {
  const out = { set: {}, unset: [], insert: null, done: 0, skipped: [] };
  for (const [path, expected, next] of edits) {
    const { found, value } = read(doc, path);
    const name = patchPath(doc, path);
    if (!found) {
      out.skipped.push(`${name}: not on the page`);
      continue;
    }
    if (same(value, next) || (next === EMPTY && (value === null || value === ''))) {
      out.done += 1;
      continue;
    }
    const olds = expected && typeof expected === 'object' && expected.any ? expected.any : null;
    const ok = olds
      ? olds.some((o) => same(o, value))
      : expected === EMPTY
        ? value === undefined || value === null
        : same(expected, value);
    if (!ok) out.skipped.push(`${name}: now reads ${JSON.stringify(value)?.slice(0, 90)}`);
    else if (next === EMPTY) out.unset.push(name);
    else out.set[name] = next;
  }
  if (insert) {
    const list = read(doc, insert.after.slice(0, -1)).value;
    if (Array.isArray(list)) {
      if (list.some((x) => x?._key === insert.item._key)) out.done += 1;
      else out.insert = { after: patchPath(doc, insert.after), item: insert.item };
    }
  }
  return out;
}

export const changes = (p) => Object.keys(p.set).length + p.unset.length + (p.insert ? 1 : 0);

/** The document with its plan carried out (for a snapshot file, and the unit test). */
export function carryOut(doc, { edits, insert }) {
  const p = plan(doc, { edits, insert });
  const next = structuredClone(doc);
  for (const [path, , value] of edits) {
    const name = patchPath(doc, path);
    if (!(name in p.set) && !p.unset.includes(name)) continue;
    const parent = path.slice(0, -1).reduce((v, step) => {
      return isKey(v, step) ? v.find((x) => x?._key === step) : v[step];
    }, next);
    const last = path[path.length - 1];
    if (value === EMPTY) delete parent[last];
    else parent[last] = value;
  }
  if (p.insert) {
    const list = read(next, insert.after.slice(0, -1)).value;
    const at = list.findIndex((x) => x?._key === insert.after.at(-1));
    list.splice(at + 1, 0, insert.item);
  }
  return next;
}

function report(id, p) {
  console.log(`\n${id}: ${changes(p)} to change, ${p.done} already right`);
  for (const [k, v] of Object.entries(p.set)) {
    console.log(`  set    ${k}\n         ${JSON.stringify(v).slice(0, 200)}`);
  }
  for (const k of p.unset) console.log(`  clear  ${k}`);
  if (p.insert) console.log(`  add    ${p.insert.item.name} after ${p.insert.after}`);
  for (const s of p.skipped) console.log(`  LEFT ALONE  ${s}`);
}

// ---- Run -------------------------------------------------------------------------------------

/** The same edits in a snapshot file (the CI snapshot, or a copy to look at locally). */
function runOnFile(file, write) {
  const raw = readFileSync(file);
  const zipped = file.endsWith('.gz');
  const lines = (zipped ? gunzipSync(raw) : raw).toString('utf8').split('\n');
  let n = 0;
  const out = lines.map((line) => {
    if (!line.trim()) return line;
    const doc = JSON.parse(line);
    const spec = EDITS.find((e) => e.id === doc._id);
    if (!spec) return line;
    const p = plan(doc, spec);
    report(doc._id, p);
    n += changes(p);
    return changes(p) ? JSON.stringify(carryOut(doc, spec)) : line;
  });
  if (write && n) {
    const text = Buffer.from(out.join('\n'), 'utf8');
    writeFileSync(file, zipped ? gzipSync(text, { level: 9 }) : text);
  }
  console.log(`\n${write ? 'WRITTEN to' : 'DRY RUN on'} ${file}: ${n} change(s).`);
}

async function runOnDataset() {
  const { client, dataset, APPLY, apply, done } = await import('./lib/sanity-lib.mjs');
  const ids = EDITS.flatMap((e) => [e.id, `drafts.${e.id}`]);
  const docs = await client.fetch('*[_id in $ids]', { ids }, { perspective: 'raw' });
  const todo = docs
    .map((doc) => ({
      doc,
      p: plan(
        doc,
        EDITS.find((e) => doc._id.endsWith(e.id)),
      ),
    }))
    .sort((a, b) => a.doc._id.localeCompare(b.doc._id));
  for (const { doc, p } of todo) report(doc._id, p);
  const work = todo.filter(({ p }) => changes(p));
  if (APPLY && work.length) {
    const dir = resolve(ROOT, '..', '_backups');
    mkdirSync(dir, { recursive: true });
    const stamp = new Date().toISOString().replace(/[:.]/g, '-');
    const file = resolve(dir, `erin-finish-words-${dataset}-${stamp}.json`);
    writeFileSync(
      file,
      JSON.stringify(
        work.map(({ doc }) => doc),
        null,
        2,
      ),
    );
    console.log(`\nBacked up ${work.length} document(s) to ${file}`);
  }
  for (const { doc, p } of work) {
    await apply(`${doc._id}: ${changes(p)} change(s)`, () => {
      // ifRevisionId: refuse if someone edited the page since the read above.
      let patch = client.patch(doc._id).ifRevisionId(doc._rev);
      if (Object.keys(p.set).length) patch = patch.set(p.set);
      if (p.unset.length) patch = patch.unset(p.unset);
      if (p.insert) patch = patch.insert('after', p.insert.after, [p.insert.item]);
      return patch.commit();
    });
  }
  done(work.reduce((n, { p }) => n + changes(p), 0));
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const at = process.argv.indexOf('--file');
  if (at > 0) runOnFile(resolve(process.argv[at + 1]), process.argv.includes('--apply'));
  else await runOnDataset();
}
