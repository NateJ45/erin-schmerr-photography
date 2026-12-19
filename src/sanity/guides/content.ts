// Safe to edit by hand
// =============================================================================
// Site Guide content: plain-language pages for the site's owner
// =============================================================================
// PORTS.md cards 41 and 242. This is DATA, not code: each guide is a page of typed
// blocks, drawn by the kit (src/sanity/kit/guide/). How to write one, with every
// block: docs/agent/studio-guides.md.
//
// Guides live in the repo, not in Sanity, so nobody can delete the page they need.
// This file holds the sections, the order and which guide helps with what. The
// pages themselves:
//   basics.ts       where to start, and when something goes wrong
//   work.ts         stories, photographs, magazines, kind words and bookings
//   pages.ts        pages and words
//   links.ts        short links and QR codes
//   care.ts         looking after it
//   people.ts       adding a helper
//   phoneGuides.ts  the family's own (PORTABLE: do not edit it here)
//   glossary.ts     the words this site explains
//
// ── HOW TO WRITE ────────────────────────────────────────────────────────────
//   - One job per page. The answer first; the background in a fold-out.
//   - Say what to click, then what they will see.
//   - `backticks` for a THING YOU CLICK OR SEE, exactly as the Studio writes it.
//     src/lib/guide-wording.test.ts reads the Studio's own code and fails on a
//     name that is not there.
//   - **double asterisks** for a word worth emphasis, and for anything typed.
//   - [the words](guide:slug) or [the words](guide:slug#Heading) to link a guide.
//   - A fold with `fix: true` is also listed under "Something's wrong?", so title it
//     the way the person would say the problem.
//   - No em-dashes. `checked` is the day somebody last followed it in the Studio.
//   - `was` holds a guide's old addresses, so saved links still open something.
// =============================================================================

import type { KitGuideBlock } from '../kit/guide/GuidePage';
import { phoneGuides } from './phoneGuides.ts';
import { peopleGuides } from './people.ts';
import { linkGuides } from './links.ts';
import { fixGuides, startGuides } from './basics.ts';
import { careGuides } from './care.ts';
import { pageGuides } from './pages.ts';
import { bookingGuides, pressGuides, storyGuides } from './work.ts';
import type { FieldGuideMap, StudioTarget } from '../../lib/studio-kit';

export type DiyLevel = 'self' | 'ask' | 'mixed';

/** Where a "Take me there" link goes: a page, a list, a tool, or something new. */
export type PathLink = StudioTarget;

/** Every block a guide can hold: the list in src/lib/guide-wiki.ts. */
export type GuideBlock = KitGuideBlock;

/** Names the prose refers to. Use these, do not hardcode them in guides. */
export const SITE = {
  /** Who to ask when a guide does not cover it. */
  contactName: 'your web designer',
};

/** The sections of the guide, in the order the contents list them. */
export const GUIDE_CATEGORIES = [
  'Start here',
  'Stories and photographs',
  'Magazines and kind words',
  'Bookings',
  'Pages and words',
  'Looking after it',
  'When something goes wrong',
] as const;

/** The last two are the shared phoneGuides.ts's own names. No page keeps them: see `shared` below. */
export type GuideCategory = (typeof GUIDE_CATEGORIES)[number] | 'Pictures' | 'Housekeeping';

export interface Guide {
  slug: string;
  category: GuideCategory;
  title: string;
  icon: string;
  lead: string;
  diy: DiyLevel;
  /** The day somebody last followed this page in the Studio, "2026-12-19". */
  checked?: string;
  /** A second level inside the section, for a section too long for one list. */
  group?: string;
  /** Slugs this guide used to have, or of guides joined into it: their links open this one. */
  was?: string[];
  /** How long the job takes: "About 5 minutes". */
  takes?: string;
  /** What it costs, when money could come into it: "Free". */
  cost?: string;
  /** Things to have ready before starting. */
  ready?: string[];
  body: GuideBlock[];
}

// The family's own guides, under this site's sections. 'post-a-photo' is left out: its job
// needs a gallery or a post to put the photo in, and this site has neither.
const shared = phoneGuides(SITE.contactName, ['post-a-photo']).map((g): Guide => ({
  ...g,
  category: g.slug === 'earlier-versions' ? 'When something goes wrong' : 'Start here',
}));

/** Every guide, in the order the contents list them inside each section. */
export const guides: Guide[] = [
  ...startGuides,
  ...shared.filter((g) => g.category === 'Start here'),
  ...storyGuides,
  ...pressGuides,
  ...bookingGuides(SITE.contactName),
  ...pageGuides(SITE.contactName),
  ...linkGuides,
  ...careGuides(SITE.contactName),
  ...peopleGuides(SITE.contactName),
  ...fixGuides(SITE.contactName),
  ...shared.filter((g) => g.category !== 'Start here'),
];

/** The pages under "Start here" on the guides home, in order (kit.config.ts guide.start). */
export const GUIDES_TO_START = ['start-here', 'add-a-story', 'messages', 'mini-sessions'];

/**
 * Which guides "Help for this page" shows for each document type (kit.config.ts
 * guide.forType, PORTS.md card 110). '*' is the fallback for anything unlisted.
 */
export const GUIDES_FOR_TYPE: Record<string, string[]> = {
  '*': ['edit-a-page', 'before-you-publish', 'find-your-way'],
  story: [
    'add-a-story',
    'add-photos',
    'choose-a-cover',
    'images-and-alt',
    'credit-people',
    'order-stories',
    'leave-out-of-archive',
    'share-a-preview',
    'seo-fields',
    'take-it-down',
  ],
  publication: ['add-a-magazine', 'images-and-alt', 'take-it-down'],
  collaborator: ['credit-people', 'take-it-down'],
  testimonial: ['add-kind-words', 'take-it-down'],
  homePage: ['edit-a-page', 'mini-sessions', 'sessions-and-prices', 'add-a-section', 'seo-fields'],
  contactPage: ['booking-page', 'messages', 'seo-fields'],
  // The Sessions page is one of these too.
  page: [
    'edit-a-page',
    'sessions-and-prices',
    'add-a-section',
    'add-a-page',
    'before-you-publish',
    'share-a-preview',
    'seo-fields',
    'make-a-page-private',
    'page-off-the-website',
  ],
  privatePage: ['make-a-page-private', 'add-a-section', 'edit-a-page'],
  sectionPreset: ['reuse-sections'],
  siteSettings: ['menus-and-footer', 'logo-and-icon'],
  businessInfo: ['menus-and-footer'],
  announcement: ['put-up-a-notice', 'take-it-down'],
  popup: ['put-up-a-notice', 'take-it-down'],
  redirect: ['add-a-page'],
  shortLink: ['short-links', 'qr-codes'],
};

/**
 * Which guide section explains a field (kit.config.ts guide.forField, PORTS.md
 * card 134): a quiet "How to" chip after its description that opens the guide at
 * that heading. Name fields that mean one thing everywhere: `seoTitle`, not `title`.
 * src/lib/studio-guides.test.ts checks every guide and heading exists.
 */
export const GUIDE_FOR_FIELD: FieldGuideMap = {
  fields: {
    seoTitle: { guide: 'seo-fields' },
    seoDescription: { guide: 'seo-fields' },
    seoImage: { guide: 'seo-fields' },
    alt: { guide: 'images-and-alt', section: 'What to write' },
    cover: { guide: 'choose-a-cover', section: 'Keep the face in the frame' },
    confirmed: { guide: 'add-kind-words', section: 'When to tick Confirmed' },
    pageBuilder: { guide: 'add-a-section', section: 'Add one' },
    slug: { guide: 'add-a-page', section: 'Change a name or an address' },
    password: {
      guide: 'make-a-page-private',
      section: 'Private: only people with the password can see it',
    },
  },
  // Schema type name -> section, for a type used in many places (none yet).
  types: {},
};
