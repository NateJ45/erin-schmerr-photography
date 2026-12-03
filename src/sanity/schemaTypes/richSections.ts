// Foundation, edit with care
// Rich section block library — the 8 generalized section types that power the
// four core pages (home, about, services, process). Each type is a generalized
// section rendered through a site component, with no client-specific copy,
// names, or domain vocabulary baked in.
//
// Per-page curated lists (HOME_SECTION_TYPES, ABOUT_SECTION_TYPES, etc.). Since
// 2026-11-20 Home, About, Contact and Privacy take this site's own blocks only;
// Services and Process still take the general SECTION_TYPES (see the lists).
// Register only via richSectionSchemas in studio/schemaTypes/index.ts.
//
// SectionRenderer (src/components/SectionRenderer.astro) maps every _type here
// to a component in src/components/sections/.
//
// sectionCadence.ts classifies each type as SELF_CONTAINED or CONTENT.
// See the classification table in the Phase B plan for reasoning.

import { defineType, defineField, defineArrayMember } from 'sanity';
import { UserIcon } from '@sanity/icons/User';
import { StarIcon } from '@sanity/icons/Star';
import { DocumentTextIcon } from '@sanity/icons/DocumentText';
import { PinIcon } from '@sanity/icons/Pin';
import { CheckmarkCircleIcon } from '@sanity/icons/CheckmarkCircle';
import { UsersIcon } from '@sanity/icons/Users';
import { SyncIcon } from '@sanity/icons/Sync';
import { SECTION_TYPES } from './sections';
import {
  columnsField,
  headingAccentField,
  hideWhenRich,
  richTwin,
  scriptAccentField,
} from './_appearanceFields';

// ── Shared helpers (mirrors sections.ts helpers — keep in sync if you change
//    the main helpers, or extract to a shared file in a future refactor) ──────

const imageWithAlt = (name = 'image', title = 'Image') =>
  defineField({
    name,
    title,
    type: 'image',
    options: { hotspot: true },
    fields: [
      defineField({
        name: 'alt',
        title: 'Alt text',
        type: 'string',
        description: 'Describe the photo in a few words, for screen readers and search engines.',
        validation: (R) => R.required(),
      }),
    ],
  });

// Prose body identical to sections.ts proseBody
const proseBody = (name = 'body', title = 'Text') =>
  defineField({
    name,
    title,
    type: 'array',
    of: [
      defineArrayMember({
        type: 'block',
        styles: [
          { title: 'Normal', value: 'normal' },
          { title: 'Heading', value: 'h2' },
          { title: 'Subheading', value: 'h3' },
          { title: 'Quote', value: 'blockquote' },
        ],
        lists: [
          { title: 'Bullet', value: 'bullet' },
          { title: 'Numbered', value: 'number' },
        ],
        marks: {
          decorators: [
            { title: 'Bold', value: 'strong' },
            { title: 'Italic', value: 'em' },
          ],
          annotations: [
            {
              name: 'link',
              type: 'object',
              title: 'Link',
              fields: [
                defineField({
                  name: 'href',
                  title: 'URL',
                  type: 'url',
                  validation: (R) => R.uri({ allowRelative: true }),
                }),
              ],
            },
          ],
        },
      }),
    ],
  });

// scaffold: about
// ── 1. founderSection ────────────────────────────────────────────────────────
// Two-column bio block: portrait + prose intro. Use once per site (home page).
// Manages its own bg-background surface (SELF_CONTAINED).
export const founderSection = defineType({
  name: 'founderSection',
  title: 'Founder bio',
  type: 'object',
  icon: UserIcon,
  fields: [
    imageWithAlt('portrait', 'Portrait photo'),
    defineField({ name: 'eyebrow', title: 'Eyebrow (optional)', type: 'string' }),
    defineField({
      name: 'headline',
      title: 'Headline',
      type: 'string',
      validation: (R) => R.required(),
    }),
    proseBody('content', 'Bio text'),
    defineField({ name: 'cta', title: 'Button (optional)', type: 'ctaBlock' }),
  ],
  preview: {
    select: { title: 'headline', media: 'portrait' },
    prepare: ({ title, media }) => ({
      title: title || 'Founder bio',
      subtitle: 'Founder bio',
      media,
    }),
  },
});
// scaffold:end

// scaffold: testimonials
// ── 3. testimonialsSection ───────────────────────────────────────────────────
// Testimonial grid with an optional featured pull-quote above.
// References service testimonial docs (resolved at query time via sectionsProjection).
// Manages its own surface-warm bg-background (SELF_CONTAINED).
export const testimonialsSection = defineType({
  name: 'testimonialsSection',
  title: 'Testimonials',
  type: 'object',
  icon: StarIcon,
  fields: [
    defineField({ name: 'eyebrow', title: 'Eyebrow (optional)', type: 'string' }),
    defineField({
      name: 'headline',
      title: 'Headline',
      type: 'string',
      validation: (R) => R.required(),
    }),
    scriptAccentField('headline'),
    headingAccentField(),
    defineField({
      name: 'subhead',
      title: 'Subhead (optional)',
      type: 'text',
      rows: 2,
      hidden: hideWhenRich('subheadRich'),
    }),
    richTwin('subheadRich', 'Subhead'),
    defineField({
      name: 'featuredQuote',
      title: 'Featured testimonial (large pull-quote)',
      type: 'reference',
      to: [{ type: 'testimonial' }],
      description: 'Optional. The large pull-quote above the grid.',
    }),
    defineField({
      name: 'testimonialsToShow',
      title: 'Testimonials in grid (in order)',
      type: 'array',
      of: [defineArrayMember({ type: 'reference', to: [{ type: 'testimonial' }] })],
    }),
    defineField({
      name: 'attribution',
      title: 'Attribution line (optional)',
      type: 'string',
      description: 'Example: "From the studio\'s Google reviews."',
    }),
  ],
  preview: {
    select: { title: 'headline' },
    prepare: ({ title }) => ({ title: title || 'Testimonials', subtitle: 'Testimonials' }),
  },
});
// scaffold:end

// scaffold: about
// ── 4. storySection ──────────────────────────────────────────────────────────
// Long-form narrative block: sticky portrait, story prose, attribution + credential lines.
// Participates in alternating surface cadence (CONTENT) — receives surface prop.
export const storySection = defineType({
  name: 'storySection',
  title: 'Story / narrative',
  type: 'object',
  icon: DocumentTextIcon,
  fields: [
    defineField({ name: 'eyebrow', title: 'Eyebrow (optional)', type: 'string' }),
    defineField({
      name: 'headline',
      title: 'Headline',
      type: 'string',
      validation: (R) => R.required(),
    }),
    proseBody('content', 'Story text'),
    imageWithAlt('portrait', 'Portrait photo (optional)'),
    defineField({
      name: 'attribution',
      title: 'Attribution line (optional)',
      type: 'string',
      description: 'Example: "Your Name, Founder"',
    }),
    defineField({
      name: 'credentialLine',
      title: 'Credentials line (optional)',
      type: 'text',
      rows: 2,
      description: 'One plain sentence with real credentials. Must be accurate, not aspirational.',
    }),
    defineField({
      name: 'serviceAreaLine',
      title: 'Service area mention (optional)',
      type: 'string',
      description: 'Single line mentioning where you work.',
    }),
  ],
  preview: {
    select: { title: 'headline', media: 'portrait' },
    prepare: ({ title, media }) => ({
      title: title || 'Story',
      subtitle: 'Story / narrative',
      media,
    }),
  },
});
// scaffold:end

// ── 7. serviceAreaSection ────────────────────────────────────────────────────
// Two-column service area info + optional travel fee table (from businessInfo).
// Participates in alternating surface cadence (CONTENT) — receives surface prop.
export const serviceAreaSection = defineType({
  name: 'serviceAreaSection',
  title: 'Service area',
  type: 'object',
  icon: PinIcon,
  fields: [
    defineField({ name: 'eyebrow', title: 'Eyebrow (optional)', type: 'string' }),
    defineField({
      name: 'headline',
      title: 'Headline',
      type: 'string',
      validation: (R) => R.required(),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 3,
      description: 'Lead paragraph about the primary service area.',
    }),
    defineField({
      name: 'showTravelFees',
      title: 'Show travel fee tiers',
      type: 'boolean',
      initialValue: true,
      description:
        'When on, the travel fee tier table from Business Info is pulled in automatically. Turn off to show the heading and description only.',
    }),
  ],
  preview: {
    select: { title: 'headline' },
    prepare: ({ title }) => ({ title: title || 'Service area', subtitle: 'Service area' }),
  },
});

// ── 8. guaranteeSection ──────────────────────────────────────────────────────
// Trust/guarantee statement rendered as a styled callout band.
// Two sources: editor can write text inline, or leave blank to pull
// siteSettings.satisfactionGuarantee at render time.
// Participates in alternating surface cadence (CONTENT) — receives surface prop.
export const guaranteeSection = defineType({
  name: 'guaranteeSection',
  title: 'Guarantee / trust statement',
  type: 'object',
  icon: CheckmarkCircleIcon,
  fields: [
    defineField({
      name: 'text',
      title: 'Statement text (optional)',
      type: 'text',
      rows: 2,
      description:
        'The guarantee or trust statement. Leave blank to use the default text from Site Settings.',
    }),
  ],
  preview: {
    select: { title: 'text' },
    prepare: ({ title }) => ({
      title: title ? `"${String(title).slice(0, 60)}"` : 'Guarantee (from Site Settings)',
      subtitle: 'Guarantee / trust statement',
    }),
  },
});

// ── 10. teamSection ─────────────────────────────────────────────────────────
// Inline team member grid. Members are stored as inline objects rather than
// references to a teamMember collection. This keeps the core starter
// collection-free. A future modules/team module will own a full teamMember
// collection with richer fields; when that module ships, pages can migrate
// from this inline approach to the reference approach.
// SELF_CONTAINED — manages its own bg-background surface.
export const teamSection = defineType({
  name: 'teamSection',
  title: 'Team grid',
  type: 'object',
  icon: UsersIcon,
  fields: [
    defineField({ name: 'eyebrow', title: 'Eyebrow (optional)', type: 'string' }),
    defineField({
      name: 'headline',
      title: 'Headline',
      type: 'string',
      validation: (R) => R.required(),
    }),
    defineField({
      name: 'subhead',
      title: 'Subhead (optional)',
      type: 'text',
      rows: 2,
      hidden: hideWhenRich('subheadRich'),
    }),
    richTwin('subheadRich', 'Subhead'),
    defineField({
      name: 'members',
      title: 'Team members',
      type: 'array',
      validation: (R) => R.min(1).max(12),
      of: [
        defineArrayMember({
          type: 'object',
          name: 'teamMember',
          fields: [
            defineField({
              name: 'name',
              title: 'Name',
              type: 'string',
              validation: (R) => R.required(),
            }),
            defineField({ name: 'role', title: 'Role or title (optional)', type: 'string' }),
            imageWithAlt('photo', 'Photo (optional)'),
            defineField({ name: 'bio', title: 'Short bio (optional)', type: 'text', rows: 2 }),
            defineField({
              name: 'socialLinks',
              title: 'Social links (optional)',
              type: 'array',
              of: [
                defineArrayMember({
                  type: 'object',
                  name: 'socialLink',
                  fields: [
                    defineField({
                      name: 'label',
                      title: 'Label',
                      type: 'string',
                      description: 'Examples: LinkedIn, Instagram, Website.',
                      validation: (R) => R.required(),
                    }),
                    defineField({
                      name: 'url',
                      title: 'URL',
                      type: 'url',
                      validation: (R) => R.required().uri({ scheme: ['http', 'https'] }),
                    }),
                  ],
                  preview: { select: { title: 'label', subtitle: 'url' } },
                }),
              ],
            }),
          ],
          preview: {
            select: { title: 'name', subtitle: 'role', media: 'photo' },
            prepare: ({ title, subtitle, media }) => ({
              title: title || 'Team member',
              subtitle: subtitle || '',
              media,
            }),
          },
        }),
      ],
    }),
  ],
  preview: {
    select: { title: 'headline', members: 'members' },
    prepare: ({ title, members }) => ({
      title: title || 'Team grid',
      subtitle: `Team${Array.isArray(members) ? ` (${members.length})` : ''}`,
    }),
  },
});

// ── 11. dynamicListSection ────────────────────────────────────────────────────
// Pulls the latest items from a core collection automatically. No manual
// curation required: the editor picks the source and a limit, and the section
// self-fills at build time. Great for keeping a home page or about page fresh
// without touching code.
//
// Supported sources and what they surface:
//   journal      - Latest journal entries (newest first, up to `limit`).
//   services     - All services (ordered by orderRank). Good for a compact
//                  "what we do" overview block on a secondary page.
//   testimonials - Recent testimonials (newest first). Renders as a card row.
//   faqs         - FAQ items ordered by displayOrder. Renders as a mini
//                  accordion (no duplicate FAQPage JSON-LD — the /faq page owns
//                  that schema; this block deliberately omits it).
//
// IMPORTANT: This section is SELF_CONTAINED (manages its own surface via
// sectionCadence.ts). Blocks carry NO backgroundColor field — that rule is
// unconditional.
//
// Build-time note: items are fetched via GROQ subqueries inside sectionsProjection().
// The section renders the pre-fetched array; no client-side fetching occurs.
export const dynamicListSection = defineType({
  name: 'dynamicListSection',
  title: 'Auto list (latest content)',
  type: 'object',
  icon: SyncIcon,
  description:
    'Pulls the latest items from a collection automatically. Stays fresh on every rebuild without manual curation.',
  fields: [
    defineField({ name: 'eyebrow', title: 'Eyebrow (optional)', type: 'string' }),
    defineField({
      name: 'headline',
      title: 'Headline',
      type: 'string',
      validation: (R) => R.required(),
    }),
    defineField({
      name: 'subhead',
      title: 'Subhead (optional)',
      type: 'text',
      rows: 2,
      hidden: hideWhenRich('subheadRich'),
    }),
    richTwin('subheadRich', 'Subhead'),
    columnsField('dynamicListSection'),
    defineField({
      name: 'source',
      title: 'Show items from',
      type: 'string',
      options: {
        list: [
          { title: 'Journal (latest posts)', value: 'journal' },
          { title: 'Services (all services)', value: 'services' },
          { title: 'Testimonials (latest)', value: 'testimonials' },
          { title: 'FAQs (by display order)', value: 'faqs' },
        ],
        layout: 'radio',
      },
      initialValue: 'journal',
      validation: (R) => R.required(),
    }),
    defineField({
      name: 'limit',
      title: 'How many to show',
      type: 'number',
      initialValue: 6,
      validation: (R) => R.required().min(3).max(12),
      description: 'Between 3 and 12 items. The section shows this many in a card grid.',
    }),
    defineField({ name: 'cta', title: 'Link button (optional)', type: 'ctaBlock' }),
  ],
  preview: {
    select: { title: 'headline', source: 'source', limit: 'limit' },
    prepare: ({ title, source, limit }) => ({
      title: title || 'Auto list',
      subtitle: `Auto list: ${source ?? ''}${limit ? ` (up to ${limit})` : ''}`,
    }),
  },
});

// ── Exports ──────────────────────────────────────────────────────────────────

export const richSectionSchemas = [
  founderSection, // scaffold: about
  testimonialsSection, // scaffold: testimonials
  storySection, // scaffold: about
  serviceAreaSection,
  guaranteeSection,
  teamSection,
  dynamicListSection,
];

export const RICH_SECTION_TYPES = richSectionSchemas.map((s) => ({ type: s.name }));

// Per-page curated lists. Services and Process are SECTION_TYPES (the general
// library) plus the rich types that make sense on that page; Home, About,
// Contact and Privacy are this site's own blocks only (see below).
// U7 additions:
//   faqSection        -> HOME, ABOUT, SERVICES (inline FAQ on any marketing page)
//   logoStripSection  -> all pages (already in SECTION_TYPES via pageSectionSchemas)
//   embedSection      -> all pages (already in SECTION_TYPES via pageSectionSchemas)
//   teamSection       -> HOME, ABOUT
// Church-reverse-port additions:
//   dynamicListSection -> HOME, ABOUT (auto-pull latest content; generic small-biz sources)
//
// THIS SITE'S OWN BLOCKS ONLY (2026-11-20, "no starter left"). Home, About, Contact and Privacy
// offer only the blocks drawn for Tate Fine Art Photography; the starter's general library
// (hero, rich text, the builder kit, the rich people blocks) is no longer offered on them. Their
// code and schemas stay (PORTABLE files, sync-check, and the custom pages and old process page
// still hold some), and the Studio's insert menu hides them on every other page builder too
// (SITE_BLOCK_TYPES in sections.ts, applied by PageBuilderInput.tsx). Checked before the trim:
// no published document or draft on these four pages held a starter block.
//
// SITE_GENERAL_TYPES are the site blocks that fit on any of these pages. A NEW SITE BLOCK THAT
// BELONGS ON EVERY PAGE GOES IN THE MARKED SLOT BELOW (the sitting-guide invitation, a
// magazine block); one for a single page goes in that page's list. Add it to its insert-menu
// group in sections.ts (SITE_INSERT_GROUPS) as well, or the menu will not show it.
export const SITE_GENERAL_TYPES = [
  { type: 'kindWords' }, // scaffold: testimonials
  { type: 'kindQuote' }, // scaffold: testimonials
  { type: 'pressContents' }, // scaffold: press
  { type: 'signedClose' }, // scaffold: stories
  // ── Other workstreams' site-wide blocks merge in here (append; keep both sides). ──
];

export const HOME_SECTION_TYPES = [
  ...SITE_GENERAL_TYPES,
  // The portfolio's home page blocks (storyIndexSection.ts, pressSections.ts).
  { type: 'coverHero' }, // scaffold: stories
  { type: 'storyIndex' }, // scaffold: stories
  { type: 'publishedMarquee' }, // scaffold: press
  { type: 'tearSheetStack' }, // scaffold: press
  { type: 'proofStrip' }, // scaffold: press
  { type: 'craftNotes' }, // scaffold: stories
  { type: 'crewSection' }, // scaffold: stories
  // Direction E, "Side by Side" (homeSections.ts, 2026-12-02): the home's own blocks.
  { type: 'pairedHero' },
  { type: 'meetBand' },
  { type: 'sessionScroll' },
  { type: 'miniSessions' },
  { type: 'wallFeature' },
  // ── Home-only site blocks merge in here (append). ──
];

// Contact and Privacy build on the site-wide list, not on ABOUT_SECTION_TYPES, so the About
// page's own blocks stay on the About page.
const PEOPLE_SECTION_TYPES = [...SITE_GENERAL_TYPES];

export const ABOUT_SECTION_TYPES = [
  ...PEOPLE_SECTION_TYPES,
  // The boutique About page (aboutSections.ts, 2026-11-20); its contents line and its close
  // come from SITE_GENERAL_TYPES.
  { type: 'aboutOpening' }, // scaffold: about
  { type: 'aboutStory' }, // scaffold: about
  { type: 'aboutApproach' }, // scaffold: about
  { type: 'processFigures' }, // scaffold: about
  // ── About-only site blocks merge in here (append). ──
];

export const SERVICES_SECTION_TYPES = [
  ...SECTION_TYPES,
  { type: 'serviceAreaSection' },
  { type: 'guaranteeSection' },
];

// Every main page a page builder (card 190, ported from FBC Auburn). Contact and Privacy also
// take the block their page is built around (mainPageSections.ts); Journal takes its posts block
// (journalPostsSection.ts). Those blocks are offered on their own page only, not in the general
// library or the saved sections.
export const CONTACT_SECTION_TYPES = [...PEOPLE_SECTION_TYPES, { type: 'contactFormSection' }];
export const PRIVACY_SECTION_TYPES = [...PEOPLE_SECTION_TYPES, { type: 'privacyPolicySection' }];

export const PROCESS_SECTION_TYPES = [...SECTION_TYPES];
