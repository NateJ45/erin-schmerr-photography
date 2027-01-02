// scaffold-file: press
// Safe to edit by hand
// One time the work appeared in print or online: a magazine, an issue, a date.
// Shown on /press/ (newest first, by `date`; the printed page large, in its own shape), named in
// the home page's "As published in" line, and linked from a story's "Published in" note.

import { defineType, defineField } from 'sanity';
import { previewDate, previewSubtitle } from '../../lib/studio-icons';

export const publication = defineType({
  name: 'publication',
  title: 'Publication',
  type: 'document',
  fields: [
    defineField({
      name: 'magazine',
      title: 'Magazine or outlet',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'issue',
      title: 'Issue',
      type: 'string',
      description: 'Optional. For example "Issue 12" or "Spring 2026".',
    }),
    defineField({
      name: 'date',
      title: 'Date',
      type: 'date',
      description: 'When it came out. The Press page shows the newest first.',
    }),
    defineField({
      name: 'url',
      title: 'Link',
      type: 'url',
      description:
        'Optional. Where to read it online. The Press page opens the story that names this publication, if there is one, or else this link. With neither, it shows the page and opens nothing.',
    }),
    defineField({
      name: 'tearSheet',
      title: 'Tear sheet',
      type: 'photo',
      description:
        'A photo or scan of the printed page. The Press page shows it large and whole, so use the crop tool to cut away anything around the page.',
    }),
    defineField({
      name: 'excerpt',
      title: 'Excerpt',
      type: 'text',
      rows: 3,
      description: 'Optional. A line or two from the piece.',
      validation: (Rule) => Rule.max(300),
    }),
  ],
  preview: {
    select: { title: 'magazine', issue: 'issue', date: 'date', media: 'tearSheet' },
    prepare: ({ title, issue, date, media }) => ({
      title: title || 'Untitled publication',
      subtitle: previewSubtitle(issue ?? '', previewDate(date) || 'No date yet'),
      media,
    }),
  },
  orderings: [
    { title: 'Newest first', name: 'dateDesc', by: [{ field: 'date', direction: 'desc' }] },
  ],
});
