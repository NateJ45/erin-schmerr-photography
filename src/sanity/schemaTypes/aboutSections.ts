// scaffold-file: about
// Safe to edit by hand
// The About page's own blocks (2026-11-20, redrawn in direction E; DESIGN.md "About page"):
//   aboutOpening    Erin beside one of her photographs, her own sentence, signed, and a line
//   aboutStory      one tall photograph beside the story
//   aboutApproach   the sage panel: a statement, numbered lines, something she has said
//   processFigures  behind the scenes: five figures, "Fig 01." to "Fig 05.", beside that panel
// The "As seen in" line is `pressContents` (pressSections.ts, the press
// capability) and the close is `signedClose` (storyIndexSection.ts).
//
// No colour field on any of them (rule 9): each is SELF_CONTAINED in
// sectionCadence.ts and draws on the page's paper. No dropdowns, so nothing
// for NON_STEGA_FIELDS (rule 8b). Nothing here is computable from data (rule
// 15): every field is words or a picture only she can supply.

import { defineArrayMember, defineField, defineType } from 'sanity';
import { BlockquoteIcon } from '@sanity/icons/Blockquote';
import { DocumentTextIcon } from '@sanity/icons/DocumentText';
import { ImagesIcon } from '@sanity/icons/Images';
import { UserIcon } from '@sanity/icons/User';

/** A photo with alt text, the shape every picture field on these blocks takes. */
const photoField = (name: string, title: string, description: string) =>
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
        description: 'For people who cannot see it. Name who is in it.',
        validation: (Rule) => Rule.max(160),
      }),
    ],
  });

export const aboutOpening = defineType({
  name: 'aboutOpening',
  title: 'About: opening',
  type: 'object',
  icon: DocumentTextIcon,
  description:
    'The top of the page: two photographs side by side, a sentence of yours with your name under it, and a line about what you do.',
  fields: [
    photoField(
      'image',
      'The photograph on the left',
      'A picture of you works best. People open this page to meet you.',
    ),
    photoField(
      'imageRight',
      'The photograph on the right',
      'One of your own photographs, so they see what you make as well.',
    ),
    defineField({
      name: 'headline',
      title: 'A sentence of yours',
      type: 'string',
      description: 'In your own words, set very large.',
      validation: (Rule) => Rule.required().max(120),
    }),
    defineField({
      name: 'eyebrow',
      title: 'Your name, in the pen script (optional)',
      type: 'string',
      description: 'It signs the sentence above.',
      validation: (Rule) => Rule.max(60),
    }),
    defineField({
      name: 'subhead',
      title: 'What you do, in one line (optional)',
      type: 'string',
      description: 'Who you photograph, and where.',
      validation: (Rule) => Rule.max(160),
    }),
  ],
  preview: {
    select: { title: 'headline', media: 'image' },
    prepare: ({ title, media }) => ({
      title: title || 'About: opening',
      subtitle: 'Opening',
      media,
    }),
  },
});

export const aboutStory = defineType({
  name: 'aboutStory',
  title: 'About: your story',
  type: 'object',
  icon: UserIcon,
  description: 'Your story beside one tall photograph.',
  fields: [
    defineField({
      name: 'eyebrow',
      title: 'A few words in the pen script, under the heading (optional)',
      type: 'string',
      validation: (Rule) => Rule.max(60),
    }),
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      validation: (Rule) => Rule.required().max(90),
    }),
    defineField({
      name: 'body',
      title: 'Your story',
      type: 'array',
      description: 'A few short paragraphs.',
      of: [
        defineArrayMember({
          type: 'block',
          styles: [{ title: 'Normal', value: 'normal' }],
          lists: [],
        }),
      ],
    }),
    photoField(
      'portrait',
      'The photograph beside your story',
      'A tall one works best: a second picture of you, or one of your own photographs that suits the words.',
    ),
  ],
  preview: {
    select: { title: 'heading', media: 'portrait' },
    prepare: ({ title, media }) => ({
      title: title || 'About: your story',
      subtitle: 'Your story',
      media,
    }),
  },
});

export const aboutApproach = defineType({
  name: 'aboutApproach',
  title: 'About: approach',
  type: 'object',
  icon: BlockquoteIcon,
  description:
    'How you work, on the sage panel, with the photographs from behind the scenes beside it.',
  fields: [
    defineField({
      name: 'eyebrow',
      title: 'Small line above the statement (optional)',
      type: 'string',
      validation: (Rule) => Rule.max(60),
    }),
    defineField({
      name: 'statement',
      title: 'Statement',
      type: 'string',
      description: 'One sentence, set large.',
      validation: (Rule) => Rule.required().max(120),
    }),
    defineField({
      name: 'body',
      title: 'How you work (optional)',
      type: 'array',
      description: 'Each paragraph becomes one numbered line.',
      of: [
        defineArrayMember({
          type: 'block',
          styles: [{ title: 'Normal', value: 'normal' }],
          lists: [],
        }),
      ],
    }),
    defineField({
      name: 'voice',
      title: 'A line in your voice',
      type: 'text',
      rows: 2,
      description: 'Something you have said, in your words. It stands under the numbered lines.',
      validation: (Rule) => Rule.max(200),
    }),
    defineField({
      name: 'voiceCredit',
      title: 'Where you said it (optional)',
      type: 'string',
      validation: (Rule) => Rule.max(80),
    }),
    photoField(
      'image',
      'Photograph (a spare)',
      'Shown beside the panel only while "About: behind the scenes" holds no photographs.',
    ),
  ],
  preview: {
    select: { title: 'statement', media: 'image' },
    prepare: ({ title, media }) => ({
      title: title || 'About: approach',
      subtitle: 'Approach',
      media,
    }),
  },
});

export const processFigures = defineType({
  name: 'processFigures',
  title: 'About: behind the scenes',
  type: 'object',
  icon: ImagesIcon,
  description: 'Up to five photos from your shoots, numbered "Fig 01." to "Fig 05."',
  fields: [
    defineField({
      name: 'label',
      title: 'Small label in brackets',
      type: 'string',
      initialValue: 'Process',
      validation: (Rule) => Rule.max(40),
    }),
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      description: 'Two or three words. The first sits on the left, the rest on the right.',
      initialValue: 'Behind the scenes',
      validation: (Rule) => Rule.required().max(60),
    }),
    defineField({
      name: 'figures',
      title: 'Photos',
      type: 'array',
      description:
        'Five work best: the first wide, the second tall, the third large, the last two small.',
      validation: (Rule) => Rule.max(5),
      of: [
        defineArrayMember({
          type: 'image',
          options: { hotspot: true },
          fields: [
            defineField({
              name: 'alt',
              title: 'Describe the photo',
              type: 'string',
              validation: (Rule) => Rule.max(160),
            }),
            defineField({
              name: 'caption',
              title: 'Caption (optional)',
              type: 'string',
              description: 'A few words under the photo: a set, a light, a fitting.',
              validation: (Rule) => Rule.max(80),
            }),
          ],
        }),
      ],
    }),
  ],
  preview: {
    select: { title: 'heading', figures: 'figures', media: 'figures.0' },
    prepare: ({ title, figures, media }) => ({
      title: title || 'About: behind the scenes',
      subtitle: `${Array.isArray(figures) ? figures.length : 0} of 5 photos`,
      media,
    }),
  },
});

export const aboutSectionSchemas = [aboutOpening, aboutStory, aboutApproach, processFigures];
