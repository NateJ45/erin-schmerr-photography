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
//   decadeDoors()   the same decades as links into the archive, for the top of /stories/.
//   plateNo()       a two-digit plate number ("03").
//   storyCredits()  who made a story with her, a role once, and where it was made.
import {
  collaboratorHref,
  storyDecade,
  photoRatio,
  yearOf,
  type PortfolioPhoto,
} from './portfolio.ts';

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

/** The id of a decade's heading on /archive/; every link to a decade is made from it. */
export const decadeId = (decade: number | null) => `archive-${decade ?? 'undated'}`;

/** One decade of the archive as a link into it. */
export interface DecadeDoor<T> {
  /** "1960s" */
  name: string;
  href: string;
  /** How many photographs it holds. */
  count: number;
  /** Its picture, small: a cover wherever one is free (see decadeDoors). */
  photo: T;
}

/** How many stories stand small after a large one on /stories/: one row on a computer. */
const SMALL = 4;

/**
 * Which stories stand large on /stories/: one, then four small ones, and again. A row of four is
 * never left with a hole: one, two or three stories over are all large, four are one more row.
 */
export function leadStories(count: number): boolean[] {
  const whole = count - (count % (SMALL + 1));
  const over = count - whole;
  return Array.from({ length: count }, (_, i) =>
    i < whole ? i % (SMALL + 1) === 0 : whole === 0 || over < SMALL,
  );
}

/**
 * The archive's decades as doors. Undated photos have none, and one decade alone is no choice.
 * The picture is the cover of the decade's last story, because a cover still reads at this size.
 * Right under the doors stand the first story's first two photographs and then four covers, so
 * none of those is a door's picture while the decade has another.
 */
export function decadeDoors<
  T extends { decade: number | null; storySlug: string; isCover?: boolean },
>(photos: T[]): DecadeDoor<T>[] {
  const [first, ...rest] = new Set(photos.map((photo) => photo.storySlug));
  const near = new Set<T>([
    ...photos.filter((photo) => photo.storySlug === first).slice(0, 2),
    ...photos.filter((photo) => photo.isCover && rest.slice(0, SMALL).includes(photo.storySlug)),
  ]);
  const doors = byDecade(photos)
    .filter((group) => group.decade !== null)
    .map(({ decade, items }) => ({
      name: `${decade}s`,
      href: `/archive/#${decadeId(decade)}`,
      count: items.length,
      photo:
        items.findLast((item) => item.isCover && !near.has(item)) ??
        items.find((item) => !near.has(item)) ??
        items[0],
    }));
  return doors.length > 1 ? doors : [];
}

interface Credit {
  name?: string | null;
  role?: string | null;
  url?: string | null;
  instagram?: string | null;
}

/** A name on a story's credits, and its page when it has one. */
export interface CreditName {
  text: string;
  href: string | null;
}

/** Somebody known only by their Instagram name is written the way people write one. */
function creditName(c: Credit): string {
  const name = (c.name ?? '').trim();
  const handle = (c.instagram ?? '').trim().replace(/^@/, '');
  return handle && name.replace(/^@/, '').toLowerCase() === handle.toLowerCase()
    ? `@${handle}`
    : name;
}

/**
 * A story's credits as the panel lists them: one row for a role, with everybody who had it, and
 * the place. A venue that is credited and is also the story's place would be said twice, so it
 * keeps only the place, which then carries the venue's link.
 */
export function storyCredits(
  credits: Credit[] | null | undefined,
  location: string | null | undefined,
): { people: { role: string; names: CreditName[] }[]; place: CreditName | null } {
  const where = (location ?? '').trim();
  const roles = new Map<string, CreditName[]>();
  let venue: string | null = null;
  for (const c of credits ?? []) {
    const name = c?.name?.trim();
    if (!name) continue;
    if (where.toLowerCase().includes(name.toLowerCase())) {
      venue ??= collaboratorHref(c);
      continue;
    }
    const role = c.role?.trim() || 'Credit';
    const names = roles.get(role) ?? [];
    names.push({ text: creditName(c), href: collaboratorHref(c) });
    roles.set(role, names);
  }
  return {
    people: [...roles].map(([role, names]) => ({ role, names })),
    place: where ? { text: where, href: venue } : null,
  };
}

/** A two-digit plate number: 3 -> "03". */
export function plateNo(n: number): string {
  return String(n).padStart(2, '0');
}
