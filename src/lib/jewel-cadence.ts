// Safe to edit by hand
// =============================================================================
// The jewel cadence (2026-11-20; one sage panel since 2026-12-02)
// =============================================================================
// DIRECTION E (2026-12-02, DESIGN.md "One sage panel"): a page is cream with ONE coloured
// moment, the sage panel. assignJewels gives the first row that may be a colour field the
// sage surface (the `magenta` key, which is sage #DFE7DF in E's palette) and every other row
// cream; jewelAt() returns the sage for hand-built pages. The four keys stay because stored
// data and the measured surfaces name them. The notes below describe the 2026-11-20
// alternation this replaced; its rules on first, last and dark rows still hold.
//
// The site's palette has four jewel tones taken from Erin's photographs (wine,
// magenta, amber, forest; tokens in src/styles/globals.css, measured pairs in
// src/lib/surfaces.ts). This file decides, for one page's rows, which rows are
// drawn on a jewel and which one, so a page reads paper, colour, paper, colour.
//
// THE CONTRACT (CLAUDE.md rule 9 still holds: no colour field on any block)
//   - A row CAN be a jewel when it is one of the site's own blocks listed in
//     JEWEL_BLOCKS (the design says so), or a content block whose `look` is
//     Jewel (the editor asked for colour, src/lib/section-looks.ts).
//   - A row that can be a jewel IS one only when the row before it is not a
//     jewel and not a dark band, and the row after it is not a dark band. Two
//     colour fields never touch, so the page always alternates.
//   - The first row is never a jewel: every page opens on paper, under its
//     title or cover photograph. Nor is the last: the footer ("the jewel
//     close") is the page's closing colour field, so the band above it is paper.
//   - The jewels are dealt in JEWEL_ORDER, so a page of four colour fields
//     shows all four, and the order starts from a different jewel on each page
//     (seeded from the page's block types), so two pages read differently.
//
// SectionRenderer wraps a jewel row in `<div class="jewel surface-jewel-*">`,
// which re-points the page tokens for everything inside. Hand-built pages
// (press, guide, stories, booking) put the same classes on their own sections
// and take a jewel from `jewelAt()`. src/scripts/jewel-motion.ts animates the
// hand-offs between bands; nothing here depends on JavaScript.
// =============================================================================

import type { JewelSurface } from './surfaces.ts';

export type Jewel = 'wine' | 'magenta' | 'amber' | 'forest';

/** The four keys, all measured surfaces (surfaces.ts). Only SAGE is dealt now. */
export const JEWEL_ORDER: Jewel[] = ['wine', 'forest', 'magenta', 'amber'];

/** The one panel a page gets: `magenta` is sage (#DFE7DF, sage ink) in direction E. */
export const SAGE: Jewel = 'magenta';

/** Jewels drawn light (ink text); the others carry `data-dark-surface`. */
export const LIGHT_JEWELS = new Set<Jewel>(['magenta', 'amber']);

/**
 * The site's own blocks that are drawn as a colour field when the alternation
 * allows. Openers (the about, sessions and story covers, the story index) and
 * photo walls stay on paper, where the photographs are the colour.
 */
export const JEWEL_BLOCKS = new Set<string>([
  'aboutStory',
  'pressContents',
  'publishedMarquee',
  'proofStrip',
  'kindWords',
  'craftNotes',
  'crewSection',
  'signedClose',
  'sessionExperience',
  'heirloomsSpec',
  'investmentNote',
  'sessionQuestions',
  'sessionTeam',
  'sessionsClose',
  'contactCardSection',
]);

/**
 * Blocks that draw the page's sage panel themselves (direction E's panel and stream, PR B of the
 * inner-page rebuild, 2026-12-02): the About page's Approach (or, alone, its Process figures)
 * and the Sessions page's offers. A page holding one is dealt no jewel, so it keeps one sage
 * panel.
 */
export const OWN_SAGE_BLOCKS = new Set<string>([
  'aboutApproach',
  'processFigures',
  'sessionOffers',
]);

/** Rows that paint their own dark band; a jewel never sits against one. */
function isDark(block: { _type: string; [k: string]: unknown } | undefined): boolean {
  if (!block) return false;
  if (block._type === 'ctaBandSection') return true;
  if (block.look === 'feature') return true;
  return block._type === 'heroSection' && !!block.backgroundImage;
}

/** Whether a row asks to be a colour field at all. */
export function wantsJewel(block: { _type: string; look?: unknown }): boolean {
  if (JEWEL_BLOCKS.has(block._type)) return true;
  return typeof block.look === 'string' && block.look.replace(/[^\w-].*$/s, '') === 'jewel';
}

/** The surface name for a jewel (the class pair lives in surfaces.ts). */
export function jewelSurface(j: Jewel): JewelSurface {
  return `jewel-${j}`;
}

/** The class list a jewel band carries: the shared rule plus the jewel's own. */
export function jewelClass(j: Jewel): string {
  return `jewel surface-jewel-${j}`;
}

/** The jewel for a hand-built page's band: always the sage panel now (direction E). The
    arguments are kept so callers need not change. */
export function jewelAt(_n = 0, _start = 0): Jewel {
  void _n;
  void _start;
  return SAGE;
}

/**
 * Assign jewels to one page's rows. Returns one entry per row: the jewel the
 * row is drawn on, or null for paper (or for a row that paints its own band).
 */
export function assignJewels(blocks: { _type: string; [k: string]: unknown }[]): (Jewel | null)[] {
  const out: (Jewel | null)[] = [];
  if (blocks.some((b) => OWN_SAGE_BLOCKS.has(b._type))) return blocks.map(() => null);
  let dealt = 0;
  blocks.forEach((block, i) => {
    const prevJewel = i > 0 && out[i - 1] !== null;
    const ok =
      i > 0 &&
      i < blocks.length - 1 &&
      wantsJewel(block) &&
      !isDark(block) &&
      !prevJewel &&
      !isDark(blocks[i - 1]) &&
      !isDark(blocks[i + 1]);
    // One panel per page: only the first row that qualifies takes the sage.
    out.push(ok && dealt++ === 0 ? SAGE : null);
  });
  return out;
}
