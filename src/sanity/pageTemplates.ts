// Safe to edit by hand
// =============================================================================
// Page templates - the starting points offered when someone makes a new page
// =============================================================================
// When an editor clicks "+" on Custom pages, the Studio asks which of these to
// start from (PORTS.md card 109). Each one fills the page with sections and
// clearly marked example text, so nobody faces an empty page wondering what
// goes where, and nothing example-shaped can go live unnoticed: every example
// line starts "Example:", and the page builder shows a warning on any section
// that still has one (src/lib/page-guardrails.ts).
//
// THIS FILE IS THE SITE'S OWN. It is not PORTABLE: each fork rewrites this list. Keep to
// sections "Add a section" offers on a page; src/lib/authoring.test.ts fails if a template
// names another, leaves an array member without a `_key`, forgets the example marker, breaks
// the copy rules (no em-dashes, US spelling, no prices) or a schema limit.
//
// `sections` is a FUNCTION, called each time a page is made, and it runs the
// result through freshKeys(), so two pages made from one template never share a
// `_key`. The builders are in templateBlocks.ts (card 173).
//
// GROUPS (card 173). Sanity's "new document" menu has no headings, so
// sanity.config.ts shows each template as "<group>: <title>"
// (templateMenuTitle) and this list is kept in group order (TEMPLATE_GROUPS).
// The test checks the order. A fork renames, adds or drops groups freely.
//
// No `sanity` import here on purpose: node --test loads this file directly.
// sanity.config.ts turns the list into Studio templates.
// =============================================================================

import { freshKeys } from '../lib/authoring.ts';
import { button, example, kindWords, pressContents, signedClose } from './templateBlocks.ts';

type Rec = Record<string, unknown>;

/** The headings the template menu is sorted under, in menu order. */
export const TEMPLATE_GROUPS = ['Basics'] as const;
export type TemplateGroup = (typeof TEMPLATE_GROUPS)[number];

export interface PageTemplate {
  /** Stable id. Changing it only changes the menu; pages already made keep their content. */
  id: string;
  /** Which heading it sits under in the menu. */
  group: TemplateGroup;
  /** What the "new page" menu says (after the group). */
  title: string;
  /** One line under the title, in the menu. */
  description: string;
  /** The sections a new page starts with. */
  sections: () => Rec[];
}

/** "Basics: Short page", the way the Studio menu shows a template. */
export const templateMenuTitle = (t: PageTemplate): string => `${t.group}: ${t.title}`;

/** Build a list and give every array member a fresh key. */
const page = (...sections: Rec[]) => freshKeys(sections);

/** The note a page ends on: a heading, a sentence or two, one button and her name. */
const closingNote = (heading: string, body: string) =>
  signedClose({
    heading: example(heading),
    body: example(body),
    cta: button('Ask about a date'),
    signature: 'Erin',
  });

// ── The templates, in menu order ─────────────────────────────────────────────
// Only sections "Add a section" offers on a page (SITE_GENERAL_TYPES in
// schemaTypes/richSections.ts), so anything a page starts with can be added again
// later. src/lib/authoring.test.ts checks that.

export const PAGE_TEMPLATES: PageTemplate[] = [
  {
    id: 'page-short',
    group: 'Basics',
    title: 'Short page',
    description: 'A heading, a sentence or two, one button and your name.',
    sections: () =>
      page(closingNote('What this page is for', 'A sentence or two in your own words.')),
  },
  // scaffold:start testimonials
  {
    id: 'page-kind-words',
    group: 'Basics',
    title: 'Kind words page',
    description: 'What people wrote to you, the magazines, then a note from you.',
    sections: () =>
      page(
        kindWords(),
        pressContents(), // scaffold: press
        closingNote('Come and have yours taken', 'A sentence about what happens next.'),
      ),
  },
  // scaffold:end
  {
    id: 'page-blank',
    group: 'Basics',
    title: 'Blank page',
    description: 'No sections. Add your own with "Add a section".',
    sections: () => [],
  },
];
