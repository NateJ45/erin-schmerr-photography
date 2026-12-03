// scaffold-file: stories
// Safe to edit by hand
// The editorial pages' derived words and layouts (DESIGN.md "Stories", "A story",
// "Press", "Archive"; rebuilt in direction E's idiom 2026-12-02, PR D of the inner-page
// rebuild). Everything here is worked out from the story and publication documents at
// build time (rule 13): nothing is typed twice.
//
//   pairUp()        any list in rows of two (the /stories/ covers, the story's opener).
//   storyPen()      the few words in the pen script under a story's title: the year
//                   it was made, else the decade its look comes from.
//   streamRows()    a story's photos as one unbroken scroll: two portraits side by
//                   side, anything wider (or a portrait with no partner) on its own.
//   byDecade()      archive photos grouped by their story's decade, oldest first.
//   plateNo()       a two-digit plate number ("03").
import { storyDecade, photoRatio, yearOf, type PortfolioPhoto } from './portfolio.ts';

/** Splits a list into rows of two; an odd last item gets a row of its own. */
export function pairUp<T>(items: T[]): T[][] {
  const rows: T[][] = [];
  for (let i = 0; i < items.length; i += 2) rows.push(items.slice(i, i + 2));
  return rows;
}

/** The pen-script line under a story's title: "2023", else "the 1950s", else "". */
export function storyPen(story: {
  startedFrom?: string | null;
  title?: string | null;
  dek?: string | null;
  date?: string | null;
}): string {
  const year = yearOf(story.date);
  if (year !== null) return String(year);
  const decade = storyDecade(story);
  return decade === null ? '' : `the ${decade}s`;
}

/** One row of a story's scroll: one photo, or two portraits side by side. */
export interface StreamRow<T> {
  /** Each photo with its plate number. */
  plates: { photo: T; no: number }[];
}

/**
 * Lays a story's photos out as one unbroken scroll (the home's session scroll): two
 * portraits in a row sit side by side, a landscape or square photo runs the full width, and
 * a portrait with no portrait after it runs full width too. Photos keep their order; plates
 * are numbered from `firstNo`.
 */
export function streamRows<T extends PortfolioPhoto>(photos: T[], firstNo = 1): StreamRow<T>[] {
  const rows: StreamRow<T>[] = [];
  const portrait = (p: T | undefined) => !!p && photoRatio(p) < 0.95;
  let no = firstNo;
  for (let i = 0; i < photos.length; i++) {
    if (portrait(photos[i]) && portrait(photos[i + 1])) {
      rows.push({
        plates: [
          { photo: photos[i], no: no++ },
          { photo: photos[i + 1], no: no++ },
        ],
      });
      i++;
    } else {
      rows.push({ plates: [{ photo: photos[i], no: no++ }] });
    }
  }
  return rows;
}

/**
 * Groups items by a decade (null for none), oldest decade first, undated last. Inside a
 * decade the items keep the order they came in.
 */
export function byDecade<T extends { decade: number | null }>(
  items: T[],
): { decade: number | null; items: T[] }[] {
  const groups = new Map<number | null, T[]>();
  for (const item of items) {
    const list = groups.get(item.decade);
    if (list) list.push(item);
    else groups.set(item.decade, [item]);
  }
  return [...groups.entries()]
    .sort(([a], [b]) => (a === null ? 1 : b === null ? -1 : a - b))
    .map(([decade, list]) => ({ decade, items: list }));
}

/** A two-digit plate number: 3 -> "03". */
export function plateNo(n: number): string {
  return String(n).padStart(2, '0');
}
