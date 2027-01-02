// scaffold-file: press
// Safe to edit by hand
// The press derivations, worked out from Publications. A pure file (type-only import) so
// node --test can check it.
//   contentsEntries()  the About page's "As seen in" line (PressContents.astro).
//   printedRows()      how the printed pages stand on /press/: rows of one height.
import type { Publication } from './pressQueries';

/** One magazine in the line. */
export interface ContentsEntry {
  magazine: string;
  /** Its newest feature: the issue, the date and the tear sheet the hover card shows. */
  latest: Publication;
  /** How many features it has run. */
  count: number;
  /** Where its name links: that year on the press page (press.astro's ids). */
  href: string;
}

/**
 * Each magazine once, in order of its newest feature (the list arrives newest
 * first from getPublications), with that newest feature as the one to show.
 * Derived, never typed (rule 15).
 */
export function contentsEntries(publications: Publication[]): ContentsEntry[] {
  const byName = new Map<string, ContentsEntry>();
  for (const pub of publications) {
    const name = pub.magazine?.trim();
    if (!name) continue;
    const seen = byName.get(name);
    if (seen) {
      seen.count += 1;
      continue;
    }
    const year = pub.date?.slice(0, 4);
    byName.set(name, {
      magazine: name,
      latest: pub,
      count: 1,
      href: `/press/#press-${year && /^\d{4}$/.test(year) ? year : 'undated'}`,
    });
  }
  return [...byName.values()];
}

/** One printed page in its row: the share of the row it takes, and how many share that row. */
export interface PageSpan {
  share: number;
  of: number;
}

/**
 * Sets pages of different shapes side by side in rows of one height, in the order they come: a
 * page's width is its share of the row's shapes, so nothing is trimmed and no row has a hole.
 * `full` is the width-over-height a whole row should add up to (2.2 is three upright pages).
 * Every way of splitting the list is weighed and the most even one wins, so a new magazine never
 * pushes one page onto a line of its own. Where that cannot be helped, the page keeps the height
 * of a full row instead of growing to the page's width.
 */
export function printedRows(ratios: number[], full: number): PageSpan[] {
  // cost[i]: how uneven the best split of the first i pages is; start[i]: where its last row begins.
  const cost = [0];
  const start = [0];
  for (let end = 1; end <= ratios.length; end++) {
    cost[end] = Infinity;
    let sum = 0;
    for (let from = end - 1; from >= 0; from--) {
      sum += ratios[from];
      const total = cost[from] + (sum - full) ** 2;
      if (total < cost[end]) {
        cost[end] = total;
        start[end] = from;
      }
    }
  }
  const spans: PageSpan[] = [];
  for (let end = ratios.length; end > 0; end = start[end]) {
    const row = ratios.slice(start[end], end);
    const sum = row.reduce((a, b) => a + b, 0);
    const across = sum < full * 0.7 ? full : sum;
    spans.unshift(...row.map((ratio) => ({ share: ratio / across, of: row.length })));
  }
  return spans;
}
