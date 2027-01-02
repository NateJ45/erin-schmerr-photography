// Safe to edit by hand
// =============================================================================
// stand-ins.ts - which free stock picture holds which place (2027-01-01)
// =============================================================================
// A place for a photograph with nothing in it draws a free stock picture, so the page keeps its
// shape until Erin's own goes in. They are NEVER her work, and every one must be replaced before
// the site opens. This file says what each one shows and which place it fills. Two readers:
//   - the website, through family-placeholders.ts, which adds the picture files
//   - the Studio, through still-needed.ts, which names every stock picture that is showing
// Pure: no image imports, so the Studio and the unit tests can load it.
// =============================================================================

/** What each stand-in shows, for its alt text and for the Studio's list. */
const SHOWS = {
  p01: 'parents lifting their daughter in a meadow',
  p02: 'a family in silhouette against the evening sky',
  p03: 'a family walking a path at sunset',
  p04: 'a family flying a kite over a wheat field',
  p05: 'parents holding their toddler in low golden sun',
  p06: 'children in tall summer grass',
  p07: 'a toddler walking through dandelions',
  p08: 'a girl running through wildflowers',
  p09: 'a girl in red boots, sitting in long grass',
  p10: 'a girl in a flower crown with ribbons',
  p11: 'a girl looking out of a window',
  p12: 'a mother and daughter laughing on a sofa',
  p13: 'a toddler in a mint dress, seen from behind',
  p14: "a boy kissing a little girl's cheek",
  p16: 'a mother and daughter cheek to cheek',
  p17: 'a girl sitting on a hillside',
  p18: 'a mother and her newborn, in black and white',
  p19: 'a photographer with her camera',
} as const;

export type StandInId = keyof typeof SHOWS;

/** What a stand-in shows, in a few plain words. */
export const standInShows = (id: StandInId): string => SHOWS[id];

/** The stand-in's alt text, marked as a stand-in. */
export function standInAlt(id: string): string {
  return `Stand-in photo: ${SHOWS[id as StandInId] ?? 'a family outdoors'}`;
}

/** Where the people are, as an object-position, so a narrow or a wide crop keeps them. `wide` is
 *  for a screen wider than it is tall, where the home page's words cover the middle of the two. */
const FOCUS: Partial<Record<StandInId, { at: string; wide?: string }>> = {
  p01: { at: '40% 42%' },
  p02: { at: '52% 60%' },
  p04: { at: '20% 35%' },
  p05: { at: '50% 35%' },
  p06: { at: '60% 50%' },
  p08: { at: '33% 35%' },
  p09: { at: '58% 40%' },
  p10: { at: '50% 30%' },
  p11: { at: '57% 40%' },
  p12: { at: '72% 35%', wide: '92% 35%' },
  p13: { at: '66% 55%' },
  p14: { at: '48% 50%' },
  p16: { at: '55% 45%' },
  p17: { at: '45% 80%' },
};

/** The stand-in's focal point as CSS variables, read by FamilyPhoto.astro. */
export function standInFocus(id: string): string | undefined {
  const focus = FOCUS[id as StandInId];
  if (!focus) return undefined;
  return `--at: ${focus.at};${focus.wide ? ` --at-wide: ${focus.wide};` : ''}`;
}

/** The paired hero's stand-in pairs (left, right), in the mockup's order. */
export const STAND_IN_PAIRS: [StandInId, StandInId][] = [
  ['p08', 'p01'],
  ['p12', 'p16'],
  ['p04', 'p05'],
  ['p10', 'p14'],
  ['p11', 'p06'],
];

/** One session in order, for sessionScroll: [id, width]. No captions: a made-up time or place
 *  under a stock picture would read as hers. */
export const STAND_IN_SESSION: [StandInId, 'full' | 'half'][] = [
  ['p03', 'full'],
  ['p09', 'half'],
  ['p13', 'half'],
  ['p17', 'full'],
  ['p07', 'half'],
  ['p18', 'half'],
  ['p02', 'full'],
];

/** The mini-session tiles' stand-ins, in order. Studio preview only: in public a date with no
 *  photograph is drawn as the date itself. */
export const STAND_IN_MINIS: StandInId[] = ['p06', 'p04', 'p11'];

/** The sessions on the Sessions page, in order. */
export const STAND_IN_OFFERS: StandInId[] = ['p09', 'p13', 'p07'];

/** The booking page's "Family and children" card. */
export const STAND_IN_BOOKING: StandInId = 'p17';

/** The sitting guide: its cover, then a picture for each chapter. */
export const STAND_IN_GUIDE = {
  cover: 'p05',
  wear: 'p06',
  prepare: 'p04',
  expect: 'p11',
  after: 'p12',
} as const satisfies Record<string, StandInId>;
