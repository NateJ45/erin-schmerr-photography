// Safe to edit by hand
// The stand-in photographs' files (homeSections.ts, 2026-12-02): free stock from Unsplash (ids in
// src/assets/placeholders/families/SOURCES.txt), NEVER Erin's own work, which lives outside the
// repo. A block with no photo set in the Studio draws one of these, so the page keeps its shape
// until her pictures go in. What each shows and where it goes is stand-ins.ts, which the Studio's
// list of stock pictures reads too. Every alt text says "Stand-in", so one never passes for hers.
import type { ImageMetadata } from 'astro';

export {
  standInAlt,
  standInFocus,
  STAND_IN_BOOKING,
  STAND_IN_GUIDE,
  STAND_IN_MINIS,
  STAND_IN_OFFERS,
  STAND_IN_PAIRS,
  STAND_IN_SESSION,
} from './stand-ins';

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
