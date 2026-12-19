// Safe to edit by hand
// =============================================================================
// Photographs for the Studio's own screens (docs/agent/studio-design.md)
// =============================================================================
// The query behind Home's pair, its contact sheet and the Covers view, and the rules that turn
// what it returns into one entry per document. Pure: no Sanity or React imports, so studio-covers.test.ts
// can read it in bare Node.
//
// Every picture is drawn through coverSrc(): the photographer's crop and focal point are kept,
// and the file is asked for at the size it is shown.
// =============================================================================
import { docStatus, type DocState } from './studio-status.ts';

/** A photograph as the query returns it. */
export interface CoverImage {
  url?: string | null;
  lqip?: string | null;
  width?: number | null;
  height?: number | null;
  crop?: { top?: number; bottom?: number; left?: number; right?: number } | null;
  hotspot?: { x?: number; y?: number } | null;
}

export interface CoverDoc {
  _id: string;
  _updatedAt?: string | null;
  title?: string | null;
  date?: string | null;
  issue?: string | null;
  rank?: string | null;
  photos?: number | null;
  undescribed?: number | null;
  image?: CoverImage | null;
}

export interface Cover {
  /** The published id: what the editor opens. */
  id: string;
  title: string;
  year: string;
  issue: string;
  photos: number;
  rank: string;
  updatedAt: string;
  state: DocState;
  image: CoverImage | null;
}

const IMAGE = (field: string) => `"image": ${field}{
    "url": asset->url, "lqip": asset->metadata.lqip,
    "width": asset->metadata.dimensions.width, "height": asset->metadata.dimensions.height,
    crop, hotspot
  }`;

/** Run these in the raw perspective, so a draft and its published copy both come back. */
export const STORY_COVERS = `*[_type == "story" && !(_id in path("versions.**"))]{
  _id, _updatedAt, title, date, "rank": orderRank, "photos": count(photos), ${IMAGE('cover')}
}`;
export const MAGAZINE_COVERS = `*[_type == "publication" && !(_id in path("versions.**"))]{
  _id, _updatedAt, "title": magazine, date, issue, ${IMAGE('tearSheet')}
}`;

const DRAFT = 'drafts.';

/** One entry per document. The draft's words and photo win, as in the editor. */
export function coversFrom(docs: CoverDoc[], now: number = Date.now()): Cover[] {
  const byId = new Map<string, { draft?: CoverDoc; live?: CoverDoc }>();
  for (const d of docs) {
    const isDraft = d._id.startsWith(DRAFT);
    const id = isDraft ? d._id.slice(DRAFT.length) : d._id;
    const slot = byId.get(id) ?? {};
    slot[isDraft ? 'draft' : 'live'] = d;
    byId.set(id, slot);
  }
  return [...byId].map(([id, { draft, live }]) => {
    const d = (draft ?? live) as CoverDoc;
    return {
      id,
      title: d.title?.trim() || 'Untitled',
      year: /^\d{4}/.exec(d.date ?? '')?.[0] ?? '',
      issue: d.issue?.trim() ?? '',
      photos: d.photos ?? 0,
      rank: d.rank ?? '',
      updatedAt: [draft?._updatedAt, live?._updatedAt].filter(Boolean).sort().pop() ?? '',
      state: docStatus({ published: Boolean(live), draft: Boolean(draft), now }),
      image: d.image?.url ? d.image : null,
    };
  });
}

/** The two worked on last: Home's pair. */
export const latestPair = (covers: Cover[]): Cover[] =>
  [...covers].sort((a, b) => (a.updatedAt < b.updatedAt ? 1 : -1)).slice(0, 2);

/** The website's own order (the drag list). A story not placed yet comes first, so it is seen. */
export const inSiteOrder = (covers: Cover[]): Cover[] =>
  [...covers].sort((a, b) =>
    a.rank === b.rank ? a.title.localeCompare(b.title) : a.rank < b.rank ? -1 : 1,
  );

/** "2026, 12 photos" under a cover; a piece with nothing behind it is left out. */
export const coverLine = (c: Cover): string =>
  [c.issue, c.year, c.photos ? `${c.photos} ${c.photos === 1 ? 'photo' : 'photos'}` : '']
    .filter(Boolean)
    .join(', ');

const clamp = (n: number) => Math.min(1, Math.max(0, n));

/** The address of a photograph cut to `w` by `h`, inside her crop and around her focal point. */
export function coverSrc(image: CoverImage, w: number, h: number): string {
  const { width, height, crop, hotspot } = image;
  const q = new URLSearchParams();
  const l = crop?.left ?? 0;
  const t = crop?.top ?? 0;
  const keepW = 1 - l - (crop?.right ?? 0);
  const keepH = 1 - t - (crop?.bottom ?? 0);
  if (crop && width && height && keepW > 0 && keepH > 0) {
    q.set('rect', [l * width, t * height, keepW * width, keepH * height].map(Math.round).join(','));
  }
  q.set('w', String(w));
  q.set('h', String(h));
  q.set('fit', 'crop');
  if (hotspot?.x != null && hotspot.y != null) {
    // The focal point is measured on the whole file; the crop moves it.
    q.set('crop', 'focalpoint');
    q.set('fp-x', clamp((hotspot.x - l) / keepW).toFixed(3));
    q.set('fp-y', clamp((hotspot.y - t) / keepH).toFixed(3));
  }
  q.set('auto', 'format');
  return `${image.url}?${q.toString().replace(/%2C/g, ',')}`;
}

// -----------------------------------------------------------------------------
// Mini dates: the home page's own three tiles
// -----------------------------------------------------------------------------

export interface MiniTile {
  _key: string;
  title?: string | null;
  when?: string | null;
  bookingStatus?: string | null;
  image?: CoverImage | null;
}
export interface MiniBlock {
  _id: string;
  key?: string | null;
  tiles?: MiniTile[] | null;
}

export const MINI_DATES = `*[_id in ["homePage", "drafts.homePage"]]{
  _id,
  "key": pageBuilder[_type == "miniSessions"][0]._key,
  "tiles": pageBuilder[_type == "miniSessions"][0].tiles[]{
    _key, title, when, bookingStatus, ${IMAGE('image')}
  }
}`;

/** The draft's block when the home page has one, as the editor shows it. */
export const miniBlock = (docs: MiniBlock[]): MiniBlock | null => {
  const b = docs.find((d) => d._id.startsWith(DRAFT)) ?? docs[0];
  return b?.key ? b : null;
};

/** The website's own three words for a date (src/components/home/MiniSessions.astro). */
export const miniStatus = (s?: string | null): 'Spots open' | 'Fully booked' | 'Waitlist' =>
  s === 'open' ? 'Spots open' : s === 'booked' ? 'Fully booked' : 'Waitlist';
