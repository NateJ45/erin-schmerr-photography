// Safe to edit by hand
// The stand-in photographs for direction E's home blocks (homeSections.ts, 2026-12-02).
// Unsplash, licence-free (ids in src/assets/placeholders/families/SOURCES.txt); NEVER Erin's
// own work, which lives outside the repo. A block with no photo set in the Studio draws one of
// these, so the page keeps its shape until her pictures go in. Every alt text says "Stand-in"
// so a placeholder can never pass for her photograph.
import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/placeholders/families/*.jpg',
  { eager: true },
);

/** The stand-ins by their short id (p01 ... p19). */
export const STAND_INS: Record<string, ImageMetadata> = Object.fromEntries(
  Object.entries(files).map(([path, mod]) => [
    path.replace(/^.*\/(p\d+)\.jpg$/, '$1'),
    mod.default,
  ]),
);

/** What each stand-in shows, for its alt text. */
const SHOWS: Record<string, string> = {
  p01: 'a mother lifting her daughter in a meadow',
  p02: 'a family in silhouette against the evening sky',
  p03: 'a family walking a path at sunset',
  p04: 'children flying a kite on a hill',
  p05: 'a mother holding her toddler in low golden sun',
  p06: 'children in tall summer grass',
  p07: 'a child blowing dandelion seeds',
  p08: 'a girl running through wildflowers',
  p09: 'small feet in red boots',
  p10: 'a girl in a flower crown with ribbons',
  p11: 'a child by a bright window',
  p12: 'a family laughing together on a sofa at home',
  p13: 'a toddler in a mint tulle dress',
  p14: "a sibling kissing a baby's cheek",
  p16: 'a mother and daughter cheek to cheek',
  p17: 'a family on a hillside',
  p18: 'a black and white photograph of a newborn',
  p19: 'a photographer with her camera',
};

/** The stand-in's alt text, marked as a stand-in. */
export function standInAlt(id: string): string {
  return `Stand-in photo: ${SHOWS[id] ?? 'a family outdoors'}`;
}

/** The paired hero's stand-in pairs (left, right), in the mockup's order. */
export const STAND_IN_PAIRS: [string, string][] = [
  ['p08', 'p01'],
  ['p12', 'p16'],
  ['p04', 'p05'],
  ['p10', 'p14'],
  ['p11', 'p06'],
];

/** One session in order, for sessionScroll: [id, caption, width]. */
export const STAND_IN_SESSION: [string, string, 'full' | 'half'][] = [
  ['p03', '5:40pm, the walk out', 'full'],
  ['p09', 'New boots', 'half'],
  ['p13', 'The twirl', 'half'],
  ['p17', 'Top of the hill', 'full'],
  ['p07', 'Wishes', 'half'],
  ['p18', 'Back home, the baby', 'half'],
  ['p02', '7:10pm, last light', 'full'],
];

/** The mini-session tiles' stand-ins, in order. */
export const STAND_IN_MINIS = ['p06', 'p04', 'p11'];
