// Safe to edit by hand
// =============================================================================
// still-needed - everything the website is waiting for from Erin (2027-01-01)
// =============================================================================
// ONE list, read in three places, so they can never disagree:
//   - Studio Home, "Still needed from you" (src/sanity/lightTable/StillNeeded.tsx): each row
//     opens the exact field
//   - the Checkup and "Before you publish" (stillNeededRule, in src/sanity/kit.config.ts)
//   - the Live preview, where the gap is drawn in its place (src/components/Gap.astro)
// The public page leaves the line or block out until it is in (src/lib/public-words.ts).
//
// Photographs are the exception: a missing one shows a free stock picture, which must never pass
// for her work on an open site. So each photo row also names the stock pictures showing because
// of it, one by one (stock), and the Checkup lists them all (stockPicturesRule). Which picture
// fills which place is src/lib/stand-ins.ts; a new place for a photograph gets a slot() here.
//
// Worked out from what is PUBLISHED; nothing is stored and nobody ticks anything. A need whose
// block is not on the page at all does not apply, so deleting a section clears its rows.
// Pure: no Sanity client, no React. Unit tests in still-needed.test.ts.
// =============================================================================
import { publicText, isHeld } from './public-words.ts';
import { kindForSession } from './booking-link.ts';
import {
  standInShows,
  STAND_IN_BOOKING,
  STAND_IN_GUIDE,
  STAND_IN_OFFERS,
  STAND_IN_PAIRS,
  STAND_IN_SESSION,
  type StandInId,
} from './stand-ins.ts';
import type { CheckupRule } from './studio-checkup.ts';

type Obj = Record<string, unknown>;
export interface NeedDoc extends Obj {
  _id: string;
  _type: string;
}

/** Opens one field of one document in the Studio. */
export interface NeedTarget {
  doc: string;
  type?: string;
  field?: string;
}

interface Part extends NeedTarget {
  done: boolean;
  /** The stock pictures visitors see until it is in: where each sits, and which it is. */
  stock?: [place: string, id: StandInId][];
}

/** A free stock picture on the website now, because hers is missing. */
export interface StockPicture {
  /** Where it sits ("Pair 1, left"). */
  place: string;
  /** What it shows ("a girl running through wildflowers"). */
  shows: string;
  target: NeedTarget;
}

export type NeedPage =
  'Home page' | 'Sessions page' | 'About page' | 'Booking and the guide' | 'Kind words';

interface NeedSpec {
  page: NeedPage;
  /** What to send or type, in plain words. Also the label on the gap in the preview. */
  title: string;
  /** What visitors see until then. */
  why: string;
  parts: (docs: NeedDocs) => Part[];
}

export interface Need {
  id: NeedId;
  page: NeedPage;
  title: string;
  why: string;
  have: number;
  of: number;
  done: boolean;
  target: NeedTarget;
  /** The stock pictures showing because of it, one by one. */
  stock: StockPicture[];
}

/** The published documents the list reads, by id. */
export type NeedDocs = ReadonlyMap<string, NeedDoc>;

/** What the Studio fetches for the list: four pages, the quotes, and the people credited. */
export const NEEDS_QUERY =
  '*[_id in ["homePage", "page-sessions", "aboutPage", "contactPage"] || _type in ["testimonial", "collaborator"]]';

export const publishedOnly = (docs: readonly NeedDoc[]): NeedDocs =>
  new Map(docs.filter((d) => !/^(drafts|versions)\./.test(d._id)).map((d) => [d._id, d]));

// ---- Reading the page builder ----------------------------------------------------------------

const HOME = { doc: 'homePage' } as const;
const SESSIONS = { doc: 'page-sessions', type: 'page' } as const;
const ABOUT = { doc: 'aboutPage' } as const;
const CONTACT = { doc: 'contactPage' } as const;

const list = (v: unknown): Obj[] => (Array.isArray(v) ? (v as Obj[]).filter(Boolean) : []);
const hasPhoto = (v: unknown): boolean => !!(v as { asset?: unknown } | null | undefined)?.asset;
const filled = (v: unknown): boolean => !!publicText(v);
const at = (key: unknown): string => `[_key=="${String(key)}"]`;

/** The first block of a type on a page, unless it is hidden, with the path to it. */
function block(docs: NeedDocs, id: string, type: string): { b: Obj; path: string } | null {
  const b = list(docs.get(id)?.pageBuilder).find((s) => s._type === type && s.hidden !== true);
  return b ? { b, path: `pageBuilder${at(b._key)}` } : null;
}

/** One answer typed on the Booking page's "Your answers" tab. */
const answer = (field: string) => (docs: NeedDocs) => {
  const contact = docs.get('contactPage');
  return contact ? [{ ...CONTACT, field, done: filled(contact[field]) }] : [];
};

/** One place for a photograph, and the stock picture that fills it until hers is in. */
const slot = (target: NeedTarget, photo: unknown, place: string, id: StandInId): Part => ({
  ...target,
  done: hasPhoto(photo),
  stock: [[place, id]],
});

/** Frames that make "one whole session" read as one. */
const SESSION_FRAMES = 5;
const SIDES = ['left', 'right'] as const;
/** The sitting guide's pictures, in the order she reads them. */
const GUIDE_PLACES = [
  ['cover', 'The cover'],
  ['wear', 'What to wear'],
  ['prepare', 'How to prepare'],
  ['expect', 'What to expect'],
  ['after', 'Afterwards'],
] as const satisfies readonly [keyof typeof STAND_IN_GUIDE, string][];

// ---- The list, in the order it helps a parent most -------------------------------------------

const SPECS = {
  prices: {
    page: 'Sessions page',
    title: 'What each session starts at',
    why: 'Until then the site names no price. Type it once: the home page shows it too.',
    parts: (docs) => {
      const s = block(docs, 'page-sessions', 'sessionOffers');
      if (!s) return [];
      return list(s.b.offers)
        .filter((o) => !isHeld(o))
        .map((o) => ({
          ...SESSIONS,
          field: `${s.path}.offers${at(o._key)}.from`,
          done: filled(o.from),
        }));
    },
  },
  'offer-photos': {
    page: 'Sessions page',
    title: 'A photograph for each session, a family first',
    why: 'The booking page shows the same ones. Until one is in, a free stock picture fills it.',
    parts: (docs) => {
      const s = block(docs, 'page-sessions', 'sessionOffers');
      if (!s) return [];
      return list(s.b.offers)
        .filter((o) => !isHeld(o))
        .map((o, i) => {
          const name = publicText(o.name) ?? 'A session';
          const part = slot(
            { ...SESSIONS, field: `${s.path}.offers${at(o._key)}.photo` },
            o.photo,
            name,
            STAND_IN_OFFERS[i % STAND_IN_OFFERS.length],
          );
          // The booking page's family card shows this one too, and never borrows another.
          if (kindForSession(name) === 'family')
            part.stock!.push(['The booking page, "Families"', STAND_IN_BOOKING]);
          return part;
        });
    },
  },
  'opening-photos': {
    page: 'Home page',
    title: 'Two family photographs for the opening',
    why: 'They fill the first screen, side by side. Until then visitors see free stock pictures.',
    parts: (docs) => {
      const s = block(docs, 'homePage', 'pairedHero');
      if (!s) return [];
      const pairs = list(s.b.pairs);
      if (!pairs.length) {
        // With no pair of hers the page turns through all the stock pairs.
        const empty: Part = { ...HOME, field: `${s.path}.pairs`, done: false };
        const stock = STAND_IN_PAIRS.flatMap((pair, i) =>
          pair.map((id, n): [string, StandInId] => [`Pair ${i + 1}, ${SIDES[n]}`, id]),
        );
        return [{ ...empty, stock }, empty];
      }
      return pairs.flatMap((p, i) =>
        SIDES.map((side, n) =>
          slot(
            { ...HOME, field: `${s.path}.pairs${at(p._key)}.${side}` },
            p[side],
            `Pair ${i + 1}, ${side}`,
            STAND_IN_PAIRS[i % STAND_IN_PAIRS.length][n],
          ),
        ),
      );
    },
  },
  'meet-photo': {
    page: 'Home page',
    title: 'A photograph of you',
    why: 'Until then "Meet Erin" shows a stock picture of someone else.',
    parts: (docs) => {
      const s = block(docs, 'homePage', 'meetBand');
      if (!s) return [];
      return [slot({ ...HOME, field: `${s.path}.portrait` }, s.b.portrait, 'Meet Erin', 'p19')];
    },
  },
  'session-photos': {
    page: 'Home page',
    title: 'One whole family session, five photographs or more',
    why: 'In the order you took them. Until then visitors see free stock pictures.',
    parts: (docs) => {
      const s = block(docs, 'homePage', 'sessionScroll');
      if (!s) return [];
      const frames = list(s.b.frames);
      const count = Math.max(SESSION_FRAMES, frames.length);
      const standIn = (n: number): [string, StandInId] => [
        `Photograph ${n + 1}`,
        STAND_IN_SESSION[n % STAND_IN_SESSION.length][0],
      ];
      return Array.from({ length: count }, (_, i): Part => {
        if (frames[i])
          return slot(
            { ...HOME, field: `${s.path}.frames${at(frames[i]._key)}.image` },
            frames[i].image,
            ...standIn(i),
          );
        // With no frame of hers the page shows a whole stock session; with a few, only those.
        const stock = i || frames.length ? [] : STAND_IN_SESSION.map((_s, n) => standIn(n));
        return { ...HOME, field: `${s.path}.frames`, done: false, stock };
      });
    },
  },
  'mini-dates': {
    page: 'Home page',
    title: 'Your next mini dates, each with a place and a photograph',
    why: 'Until then the home page says minis run a few dates a year, and takes the email of anyone who wants to hear when.',
    parts: (docs) => {
      const s = block(docs, 'homePage', 'miniSessions');
      if (!s) return [];
      const tiles = list(s.b.tiles);
      if (!tiles.length) return [{ ...HOME, field: `${s.path}.tiles`, done: false }];
      return tiles.map((t) => ({
        ...HOME,
        field: `${s.path}.tiles${at(t._key)}.${filled(t.when) ? 'image' : 'when'}`,
        done: filled(t.when) && hasPhoto(t.image),
      }));
    },
  },
  'wall-photo': {
    page: 'Home page',
    title: 'One wide photograph for prints and albums',
    why: 'Ideally your work on a wall. Until then visitors see a free stock picture.',
    parts: (docs) => {
      const s = block(docs, 'homePage', 'wallFeature');
      if (!s) return [];
      return [slot({ ...HOME, field: `${s.path}.image` }, s.b.image, 'The wide band', 'p05')];
    },
  },
  'sessions-photos': {
    page: 'Sessions page',
    title: 'The other photographs on the Sessions page',
    why: 'One has been taken out. A free stock picture fills its place, or the drawn wall is left out.',
    parts: (docs) => {
      const opening = block(docs, 'page-sessions', 'sessionsOpening');
      const day = block(docs, 'page-sessions', 'sessionExperience');
      const pieces = block(docs, 'page-sessions', 'heirloomsSpec');
      const parts: Part[] = [];
      if (opening)
        parts.push(
          slot(
            { ...SESSIONS, field: `${opening.path}.photo` },
            opening.b.photo,
            'The opening, left',
            'p03',
          ),
        );
      if (day) {
        // The opening borrows this block's photograph for its right half.
        const part = slot(
          { ...SESSIONS, field: `${day.path}.photo` },
          day.b.photo,
          'The opening, right',
          'p17',
        );
        if (!list(day.b.steps).some((step) => hasPhoto(step.photo)))
          part.stock!.push(['Beside the steps', 'p13']);
        parts.push(part);
      }
      if (pieces) {
        // No stock picture hangs on the drawn wall: without hers it is left out.
        parts.push({
          ...SESSIONS,
          field: `${pieces.path}.pieces`,
          done: list(pieces.b.pieces).some((p) => list(p.photos).some(hasPhoto)),
        });
      }
      return parts;
    },
  },
  'about-photos': {
    page: 'About page',
    title: 'The photographs on the About page',
    why: 'One has been taken out, so a free stock picture fills its place.',
    parts: (docs) => {
      const opening = block(docs, 'aboutPage', 'aboutOpening');
      const story = block(docs, 'aboutPage', 'aboutStory');
      const approach = block(docs, 'aboutPage', 'aboutApproach');
      const scenes = block(docs, 'aboutPage', 'processFigures');
      const parts: Part[] = [];
      if (opening)
        parts.push(
          slot(
            { ...ABOUT, field: `${opening.path}.image` },
            opening.b.image,
            'The opening, left',
            'p19',
          ),
          // An older page borrows the Approach block's spare for its right half.
          slot(
            { ...ABOUT, field: `${opening.path}.imageRight` },
            hasPhoto(opening.b.imageRight) ? opening.b.imageRight : approach?.b.image,
            'The opening, right',
            'p03',
          ),
        );
      if (story)
        parts.push(
          slot(
            { ...ABOUT, field: `${story.path}.portrait` },
            story.b.portrait,
            'Beside your story',
            'p19',
          ),
        );
      if (approach) {
        // Beside the sage panel: her process photographs, else this block's spare, else stock.
        parts.push({
          ...ABOUT,
          field: scenes ? `${scenes.path}.figures` : `${approach.path}.image`,
          done: list(scenes?.b.figures).some(hasPhoto) || hasPhoto(approach.b.image),
          stock: STAND_IN_SESSION.slice(0, 3).map(([id], n) => [`Behind the scenes, ${n + 1}`, id]),
        });
      }
      return parts;
    },
  },
  'guide-photos': {
    page: 'Booking and the guide',
    title: 'The photographs in the sitting guide',
    why: 'One has been taken out, so a free stock picture fills its place.',
    parts: (docs) => {
      const contact = docs.get('contactPage');
      if (!contact) return [];
      const photos = (contact.guidePhotos ?? {}) as Obj;
      return GUIDE_PLACES.map(([key, place]) =>
        slot({ ...CONTACT, field: `guidePhotos.${key}` }, photos[key], place, STAND_IN_GUIDE[key]),
      );
    },
  },
  'kind-words': {
    page: 'Kind words',
    title: 'Kind words from a family, with their yes',
    why: 'Until one is ticked Confirmed, the home and About pages show no quote.',
    parts: (docs) => {
      const quotes = [...docs.values()].filter((d) => d._type === 'testimonial');
      const ready = quotes.find((q) => q.confirmed === true && filled(q.quote));
      const next = ready ?? quotes.find((q) => q.confirmed !== true);
      return next ? [{ doc: next._id, type: 'testimonial', field: 'quote', done: !!ready }] : [];
    },
  },
  'reply-time': {
    page: 'Booking and the guide',
    title: 'How soon you reply to a request',
    why: 'Until then the site makes no promise about it.',
    parts: answer('answerReply'),
  },
  consultation: {
    page: 'Booking and the guide',
    title: 'How long a consultation is, and how you hold it',
    why: 'A call, a video call, in person? Until then the booking page leaves the question out.',
    parts: answer('answerConsultation'),
  },
  'sitting-length': {
    page: 'Booking and the guide',
    title: 'How long a session usually runs',
    why: 'Until then the guide and the Sessions page leave the question out.',
    parts: answer('answerSittingLength'),
  },
  'hair-makeup': {
    page: 'Booking and the guide',
    title: 'Whether hair and makeup is part of a session',
    why: 'Until then the site does not mention it, and a step about it waits on the Sessions page.',
    parts: (docs) => {
      const s = block(docs, 'page-sessions', 'sessionExperience');
      const held = list(s?.b.steps)
        .filter((step) => isHeld(step))
        .map((step) => ({
          ...SESSIONS,
          field: `${s!.path}.steps${at(step._key)}.confirmed`,
          done: false,
        }));
      return [...answer('answerHairMakeup')(docs), ...held];
    },
  },
  'viewing-wait': {
    page: 'Booking and the guide',
    title: 'How soon people see their photographs',
    why: 'Until then the site says you look at them together, and gives no time.',
    parts: answer('answerViewing'),
  },
  'print-details': {
    page: 'Sessions page',
    title: 'Your papers, frames, album details and sizes',
    why: 'Visitors see none of it until you type it. Your sizes become buttons on the drawn wall.',
    parts: (docs) => {
      const s = block(docs, 'page-sessions', 'heirloomsSpec');
      if (!s) return [];
      const specs = list(s.b.pieces).flatMap((p) =>
        list(p.specs).map((spec) => ({
          ...SESSIONS,
          field: `${s.path}.pieces${at(p._key)}.specs${at(spec._key)}.value`,
          done: filled(spec.value),
        })),
      );
      // The empty list first, then her tick that these are the sizes she sells.
      const sizes = list(s.b.sizes).length
        ? { field: `${s.path}.sizesConfirmed`, done: !isHeld(s.b, 'sizesConfirmed') }
        : { field: `${s.path}.sizes`, done: false };
      return [...specs, { ...SESSIONS, ...sizes }];
    },
  },
  'creative-details': {
    page: 'Sessions page',
    title: 'What each creative session includes',
    why: 'The looks, hours, images and turnaround typed there are our suggestion, kept off the site.',
    parts: (docs) => {
      const s = block(docs, 'page-sessions', 'sessionOffers');
      if (!s) return [];
      return list(s.b.offers)
        .filter((o) => !isHeld(o) && list(o.tiers).length > 0)
        .map((o) => ({
          ...SESSIONS,
          field: `${s.path}.offers${at(o._key)}.tiersConfirmed`,
          done: !isHeld(o, 'tiersConfirmed'),
        }));
    },
  },
  'held-sessions': {
    page: 'Sessions page',
    title: 'Whether you offer digitals for new models',
    why: 'We suggested it. Visitors do not see it until you confirm, or delete it if not.',
    parts: (docs) => {
      const s = block(docs, 'page-sessions', 'sessionOffers');
      if (!s) return [];
      return list(s.b.offers)
        .filter((o) => isHeld(o))
        .map((o) => ({
          ...SESSIONS,
          field: `${s.path}.offers${at(o._key)}.confirmed`,
          done: false,
        }));
    },
  },
  team: {
    page: 'Sessions page',
    title: 'Who does hair, makeup and styling with you',
    why: 'Until a real name is in, the site leaves the team out. No team? Delete the section.',
    parts: (docs) => {
      const s = block(docs, 'page-sessions', 'sessionTeam');
      if (!s) return [];
      return list(s.b.members).map((m) => {
        const ref = (m.collaborator as { _ref?: string } | undefined)?._ref ?? '';
        return {
          ...SESSIONS,
          field: `${s.path}.members${at(m._key)}`,
          done: filled(docs.get(ref)?.name),
        };
      });
    },
  },
} satisfies Record<string, NeedSpec>;

export type NeedId = keyof typeof SPECS;
export const NEED_IDS = Object.keys(SPECS) as NeedId[];

/** The words for a gap in the preview. */
export const needTitle = (id: NeedId): string => SPECS[id].title;

/** Every need that applies to the site as it is published, done or not, in list order. */
export function allNeeds(docs: NeedDocs): Need[] {
  return NEED_IDS.flatMap((id) => {
    const spec: NeedSpec = SPECS[id];
    const parts = spec.parts(docs);
    if (!parts.length) return [];
    const have = parts.filter((p) => p.done).length;
    const opens = ({ doc, type, field }: Part): NeedTarget => ({
      doc,
      ...(type ? { type } : {}),
      ...(field ? { field } : {}),
    });
    return [
      {
        id,
        page: spec.page,
        title: spec.title,
        why: spec.why,
        have,
        of: parts.length,
        done: have === parts.length,
        target: opens(parts.find((p) => !p.done) ?? parts[0]),
        stock: parts
          .filter((p) => !p.done)
          .flatMap((p) =>
            (p.stock ?? []).map(([place, id]) => ({
              place,
              shows: standInShows(id),
              target: opens(p),
            })),
          ),
      },
    ];
  });
}

/** Only what is still missing. */
export const stillNeeded = (docs: NeedDocs): Need[] => allNeeds(docs).filter((n) => !n.done);

/** The same list, in the Checkup and on "Before you publish". */
export function stillNeededRule(): CheckupRule {
  return {
    id: 'still-needed',
    run: ({ published }) => {
      const needs = stillNeeded(publishedOnly(published as NeedDoc[]));
      if (!needs.length) return null;
      const n = needs.length;
      return {
        severity: 'Needs doing',
        label: `${n} ${n === 1 ? 'thing' : 'things'} only you can supply`,
        detail:
          'Stock pictures, prices, dates and details. Visitors never see the unfinished words, but the pages are thinner until these are in.',
        target: needs[0].target,
        targetLabel: n === 1 ? 'Open it' : 'Open the first one',
        items: needs.map((need) => ({ name: need.title, target: need.target })),
        itemLabel: 'Still needed from you',
      };
    },
  };
}

/** Every free stock picture on the website, as it is published. */
export const stockPictures = (docs: NeedDocs): (StockPicture & { page: NeedPage })[] =>
  allNeeds(docs).flatMap((n) => n.stock.map((s) => ({ ...s, page: n.page })));

/** They hold a place until hers arrive, and must be gone before the site opens: one by one. */
export function stockPicturesRule(): CheckupRule {
  return {
    id: 'stock-pictures',
    run: ({ published }) => {
      const stock = stockPictures(publishedOnly(published as NeedDoc[]));
      if (!stock.length) return null;
      const one = stock.length === 1;
      return {
        severity: 'Needs doing',
        label: one
          ? '1 free stock picture is on the website, not your work'
          : `${stock.length} free stock pictures are on the website, not your work`,
        detail: `${one ? 'It holds a place' : 'They hold places'} until your own photographs are in. Replace ${one ? 'it' : 'every one'} before the site opens to the public.`,
        target: stock[0].target,
        targetLabel: one ? 'Open it' : 'Open the first one',
        items: stock.map((s) => ({
          name: `${s.page}, ${s.place}: ${s.shows}`,
          target: s.target,
        })),
        itemLabel: 'A stock picture to replace',
      };
    },
  };
}
