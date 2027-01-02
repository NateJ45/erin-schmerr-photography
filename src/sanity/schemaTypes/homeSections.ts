// Safe to edit by hand
// =============================================================================
// The home page's blocks for design direction E, "Side by Side" (2026-12-02;
// DESIGN.md, docs/design-directions/2026-12-02-tate-families/README.md).
// =============================================================================
// Families first: the photographs do the selling, so the page is mostly pictures
// that change on their own and one unbroken session to scroll through. In order:
//
//   pairedHero     two photos side by side that change together, tall words on the seam
//   meetBand       Meet Erin: a portrait beside three short paragraphs and two buttons
//   sessionScroll  a sticky sage panel (sessions and starting prices) beside one session
//   miniSessions   three photo tiles, each with a booking status
//   wallFeature    one full-bleed photograph about prints and albums
//   kindQuote      one family's words, centred (in kindWordsSection.ts's family)
//
// Every photo is optional: left empty, a block shows the stand-in photographs in
// src/assets/placeholders/families/ (Unsplash, licence-free, read as placeholders),
// so the page keeps its shape until Erin's own pictures go in. No colour fields
// (rule 9): each block owns its ground (sectionCadence.ts lists them self-contained).
// The two dropdowns here (frameWidth, bookingStatus) are in NON_STEGA_FIELDS.
// =============================================================================
import { defineArrayMember, defineField, defineType } from 'sanity';
import { ImagesIcon } from '@sanity/icons/Images';
import { UserIcon } from '@sanity/icons/User';
import { ImageIcon } from '@sanity/icons/Image';
import { CalendarIcon } from '@sanity/icons/Calendar';
import { HomeIcon } from '@sanity/icons/Home';

const photo = (name: string, title: string, description: string) =>
  defineField({
    name,
    title,
    type: 'image',
    description,
    options: { hotspot: true },
    fields: [
      defineField({
        name: 'alt',
        title: 'Describe the photo',
        type: 'string',
        description: 'For people who cannot see it. Say who is in it and what they are doing.',
        validation: (Rule) => Rule.max(160),
      }),
    ],
  });

/** Each half of the opening is a tall, narrow strip on a phone, so a face can fall outside it. */
const PAIR_HELP =
  'Tall photos work best. A phone shows only a narrow strip of it, so click "Crop image" and put the circle on a face.';

// ── pairedHero ────────────────────────────────────────────────────────────────
export const pairedHero = defineType({
  name: 'pairedHero',
  title: 'Opening: two photos side by side',
  type: 'object',
  icon: ImagesIcon,
  description:
    'The home page opening. Two photos fill the screen side by side and change together, with three tall words down the middle.',
  fields: [
    defineField({
      name: 'words',
      title: 'Tall words',
      type: 'array',
      description: 'Three short words, one per line, set very large on the seam. Keep each short.',
      of: [defineArrayMember({ type: 'string', validation: (Rule) => Rule.max(12) })],
      validation: (Rule) => Rule.max(3),
    }),
    defineField({
      name: 'line',
      title: 'The line under them',
      type: 'text',
      rows: 2,
      description:
        'One sentence on what you photograph and where (the page title for Google too). Say the towns in plain words.',
      validation: (Rule) => Rule.max(160),
    }),
    defineField({ name: 'cta', title: 'Button', type: 'ctaBlock' }),
    defineField({
      name: 'pairs',
      title: 'Photo pairs',
      type: 'array',
      description:
        'Each pair shows together, left and right. Choose pairs that look good beside each other. Up to five. Until you add one, the website shows stock pictures.',
      validation: (Rule) => Rule.max(5),
      of: [
        defineArrayMember({
          type: 'object',
          name: 'photoPair',
          title: 'Pair',
          fields: [
            photo('left', 'Left photo', PAIR_HELP),
            photo('right', 'Right photo', PAIR_HELP),
          ],
          preview: {
            select: { left: 'left', l: 'left.alt', r: 'right.alt' },
            prepare: ({ left, l, r }) => ({
              title: [l, r].filter(Boolean).join(' / ') || 'A pair of photos',
              media: left,
            }),
          },
        }),
      ],
    }),
  ],
  preview: {
    select: { words: 'words', pairs: 'pairs' },
    prepare: ({ words, pairs }) => ({
      title: Array.isArray(words) && words.length ? words.join(' ') : 'Two photos side by side',
      subtitle: `${Array.isArray(pairs) ? pairs.length : 0} pairs`,
    }),
  },
});

// ── meetBand ──────────────────────────────────────────────────────────────────
export const meetBand = defineType({
  name: 'meetBand',
  title: 'Meet the photographer',
  type: 'object',
  icon: UserIcon,
  description: 'A portrait beside three short paragraphs and two buttons.',
  fields: [
    photo('portrait', 'Portrait', 'A tall photo of you, ideally with your camera.'),
    defineField({
      name: 'label',
      title: 'Words on the photo',
      type: 'string',
      initialValue: 'Meet Erin',
      validation: (Rule) => Rule.max(30),
    }),
    defineField({
      name: 'lead',
      title: 'First sentence',
      type: 'text',
      rows: 2,
      description: 'Set larger. One sentence.',
      validation: (Rule) => Rule.max(180),
    }),
    defineField({
      name: 'paragraphs',
      title: 'Then',
      type: 'array',
      description: 'Two short paragraphs.',
      of: [defineArrayMember({ type: 'text', rows: 3 })],
      validation: (Rule) => Rule.max(3),
    }),
    defineField({ name: 'primaryCta', title: 'First button', type: 'ctaBlock' }),
    defineField({ name: 'secondaryCta', title: 'Second button (outlined)', type: 'ctaBlock' }),
  ],
  preview: {
    select: { title: 'label', media: 'portrait' },
    prepare: ({ title, media }) => ({ title: title || 'Meet the photographer', media }),
  },
});

// ── sessionScroll ─────────────────────────────────────────────────────────────
export const sessionScroll = defineType({
  name: 'sessionScroll',
  title: 'One session, start to finish',
  type: 'object',
  icon: ImageIcon,
  description:
    'A pale sage panel with your sessions and starting prices that stays put while one whole session scrolls past beside it.',
  fields: [
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      initialValue: 'One afternoon,',
      validation: (Rule) => Rule.max(40),
    }),
    defineField({
      name: 'penWords',
      title: 'Handwritten words',
      type: 'string',
      description:
        'A few words under the heading in the handwriting face, for example "start to finish".',
      validation: (Rule) => Rule.max(24),
    }),
    defineField({
      name: 'intro',
      title: 'A sentence',
      type: 'text',
      rows: 2,
      validation: (Rule) => Rule.max(200),
    }),
    defineField({
      name: 'sessions',
      title: 'Sessions',
      type: 'array',
      validation: (Rule) => Rule.max(4),
      of: [
        defineArrayMember({
          type: 'object',
          name: 'sessionLine',
          title: 'Session',
          fields: [
            defineField({
              name: 'name',
              title: 'Name',
              type: 'string',
              validation: (Rule) => Rule.max(30),
            }),
            defineField({
              name: 'note',
              title: 'One line about it',
              type: 'string',
              validation: (Rule) => Rule.max(60),
            }),
            defineField({
              name: 'price',
              title: 'Starting price',
              type: 'string',
              description:
                'Leave empty: the website uses the price on the Sessions page for the session of the same name. Type here only to say something different.',
              validation: (Rule) => Rule.max(24),
            }),
          ],
          preview: { select: { title: 'name', subtitle: 'price' } },
        }),
      ],
    }),
    defineField({ name: 'cta', title: 'Button', type: 'ctaBlock' }),
    defineField({
      name: 'frames',
      title: 'The session, in order',
      type: 'array',
      description:
        'Photos from ONE session, in the order they were taken. Two "half width" photos in a row sit side by side.',
      validation: (Rule) => Rule.max(16),
      of: [
        defineArrayMember({
          type: 'object',
          name: 'sessionFrame',
          title: 'Photo',
          fields: [
            photo('image', 'Photo', ''),
            defineField({
              name: 'caption',
              title: 'Caption',
              type: 'string',
              description: 'A few words, for example "5:40pm, the walk out".',
              validation: (Rule) => Rule.max(40),
            }),
            defineField({
              name: 'frameWidth',
              title: 'Width',
              type: 'string',
              options: {
                list: [
                  { title: 'Full width', value: 'full' },
                  { title: 'Half width (pairs with the next half)', value: 'half' },
                ],
                layout: 'radio',
                direction: 'horizontal',
              },
              initialValue: 'full',
            }),
          ],
          preview: {
            select: { title: 'caption', subtitle: 'frameWidth', media: 'image' },
          },
        }),
      ],
    }),
  ],
  preview: {
    select: { heading: 'heading', pen: 'penWords', frames: 'frames' },
    prepare: ({ heading, pen, frames }) => ({
      title: [heading, pen].filter(Boolean).join(' ') || 'One session, start to finish',
      subtitle: `${Array.isArray(frames) ? frames.length : 0} photos`,
    }),
  },
});

// ── miniSessions ──────────────────────────────────────────────────────────────
export const miniSessions = defineType({
  name: 'miniSessions',
  title: 'Mini sessions',
  type: 'object',
  icon: CalendarIcon,
  description:
    'Up to three mini-session dates as photo tiles, each marked open, booked or join the list.',
  fields: [
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      initialValue: 'Mini sessions',
      validation: (Rule) => Rule.max(40),
    }),
    defineField({
      name: 'intro',
      title: 'A sentence',
      type: 'text',
      rows: 2,
      validation: (Rule) => Rule.max(160),
    }),
    defineField({
      name: 'tiles',
      title: 'Dates',
      type: 'array',
      validation: (Rule) => Rule.max(3),
      of: [
        defineArrayMember({
          type: 'object',
          name: 'miniTile',
          title: 'Date',
          fields: [
            photo('image', 'Photo', 'A tall photo from this setting.'),
            defineField({
              name: 'title',
              title: 'Name',
              type: 'string',
              validation: (Rule) => Rule.max(40),
            }),
            defineField({
              name: 'when',
              title: 'When and where',
              type: 'string',
              description:
                'For example "Sat 14 June, Voice of America Park". A date shows on the website once this is filled.',
              validation: (Rule) => Rule.max(60),
            }),
            defineField({
              name: 'bookingStatus',
              title: 'Status',
              type: 'string',
              options: {
                list: [
                  { title: 'Open: "Book now"', value: 'open' },
                  { title: 'Fully booked', value: 'booked' },
                  { title: 'Not open yet: "Join the list"', value: 'list' },
                ],
                layout: 'radio',
              },
              initialValue: 'list',
            }),
            defineField({ name: 'link', title: 'Link', type: 'ctaBlock' }),
          ],
          preview: {
            select: { title: 'title', subtitle: 'bookingStatus', media: 'image' },
          },
        }),
      ],
    }),
  ],
  preview: {
    select: { title: 'heading', tiles: 'tiles' },
    prepare: ({ title, tiles }) => ({
      title: title || 'Mini sessions',
      subtitle: `${Array.isArray(tiles) ? tiles.length : 0} dates`,
    }),
  },
});

// ── wallFeature ───────────────────────────────────────────────────────────────
export const wallFeature = defineType({
  name: 'wallFeature',
  title: 'Full-width photo with a line',
  type: 'object',
  icon: HomeIcon,
  description:
    'One photograph across the whole screen, with a tall heading, a line and a button over it.',
  fields: [
    photo('image', 'Photo', 'A wide photo with calm space on the left for the words.'),
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      initialValue: 'Made for your walls',
      validation: (Rule) => Rule.max(40),
    }),
    defineField({
      name: 'body',
      title: 'A sentence',
      type: 'text',
      rows: 2,
      validation: (Rule) => Rule.max(160),
    }),
    defineField({ name: 'cta', title: 'Button', type: 'ctaBlock' }),
  ],
  preview: {
    select: { title: 'heading', media: 'image' },
    prepare: ({ title, media }) => ({ title: title || 'Full-width photo', media }),
  },
});
