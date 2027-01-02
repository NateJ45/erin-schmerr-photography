// Contact page singleton. Email, social links, service area come from siteSettings.
// Form field options (project types) are wired in the Astro component, not Sanity.

import { defineType, defineField, defineArrayMember } from 'sanity';
import { sectionArrayOptions } from './sections';
import { CONTACT_SECTION_TYPES } from './richSections';
import { pageBuilderAuthoring } from '../pageBuilderAuthoring';

/** A photograph with its description, the shape every picture field here takes. */
const photoField = (name: string, title: string, description?: string) =>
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

/**
 * Fields the page stopped reading when the booking request replaced the starter's contact form
 * (2026-11-20). Typing in one changed nothing on the site, so the Studio no longer shows them
 * (2027-01-01). Their data is untouched (rule 1): src/components/ContactForm.tsx, kept but not
 * used, still knows them. Bring that form back and delete this.
 */
const UNREAD = { hidden: true } as const;

export const contactPage = defineType({
  name: 'contactPage',
  title: 'Contact Page',
  type: 'document',
  // Marketing copy is locked and structural — edit fields directly in Studio, not Canvas.
  options: { canvasApp: { exclude: true } },
  groups: [
    { name: 'answers', title: 'Your answers' },
    { name: 'seo', title: 'SEO' },
    { name: 'hero', title: 'Hero' },
    { name: 'form', title: 'The form and after' },
    { name: 'guide', title: 'The sitting guide' },
    { name: 'pageBuilder', title: 'Page layout' },
  ],
  fields: [
    // Five facts only she knows, each typed once and read wherever it belongs: this page, the
    // sitting guide and the Sessions page (src/lib/answers.ts). Empty, the site leaves the line
    // out; the Studio Home lists what is still missing (src/lib/still-needed.ts).
    defineField({
      name: 'answerReply',
      title: 'How soon do you reply?',
      type: 'string',
      group: 'answers',
      description:
        'A full sentence, as visitors will read it: "I reply within two days." Shown on this page and at the foot of Sessions.',
      validation: (Rule) => Rule.max(80),
    }),
    defineField({
      name: 'answerConsultation',
      title: 'How long is a consultation, and how do you hold it?',
      type: 'text',
      rows: 2,
      group: 'answers',
      description: 'For example "About twenty minutes, by phone or video." Shown on this page.',
      validation: (Rule) => Rule.max(240),
    }),
    defineField({
      name: 'answerSittingLength',
      title: 'How long does a session usually run?',
      type: 'text',
      rows: 2,
      group: 'answers',
      description: 'Shown in the sitting guide and on the Sessions page.',
      validation: (Rule) => Rule.max(240),
    }),
    defineField({
      name: 'answerHairMakeup',
      title: 'Is hair and makeup part of a session?',
      type: 'text',
      rows: 2,
      group: 'answers',
      description: 'And who does it, if so. Shown in the sitting guide and on the Sessions page.',
      validation: (Rule) => Rule.max(240),
    }),
    defineField({
      name: 'answerViewing',
      title: 'How soon do people see their photographs?',
      type: 'text',
      rows: 2,
      group: 'answers',
      description: 'Shown in the sitting guide and on the Sessions page.',
      validation: (Rule) => Rule.max(240),
    }),
    defineField({
      name: 'seoTitle',
      title: 'SEO title',
      type: 'string',
      group: 'seo',
      description:
        'Browser tab and Google result title. Aim for 50 to 60 characters. Front-load the location or service.',
      validation: (Rule) =>
        Rule.max(60).warning(
          'Titles longer than about 60 characters get cut off in Google search results.',
        ),
    }),
    defineField({
      name: 'seoDescription',
      title: 'SEO description',
      type: 'text',
      rows: 3,
      group: 'seo',
      description:
        'The sentence under the title in Google results. Aim for 150 to 160 characters. Write it for a person, not a search engine.',
      validation: (Rule) =>
        Rule.max(160).warning(
          'Descriptions longer than about 160 characters get cut off in Google search results.',
        ),
    }),
    defineField({
      name: 'seoImage',
      title: 'Social share image (this page)',
      type: 'image',
      group: 'seo',
      description:
        'Optional. The image shown when this page is shared on social media or in a text. Overrides the site default in Site Settings. Use a wide image, about 1200 by 630 pixels. Leave blank to use the site default.',
      options: { hotspot: true },
      fields: [defineField({ name: 'alt', title: 'Alt text', type: 'string' })],
    }),

    defineField({
      name: 'heroEyebrow',
      title: 'Hero eyebrow',
      type: 'string',
      group: 'hero',
      initialValue: 'Get in Touch.',
    }),
    defineField({
      name: 'heroHeadline',
      title: 'Hero headline',
      type: 'string',
      group: 'hero',
      initialValue: 'Start the Conversation.',
    }),
    defineField({
      name: 'heroSubhead',
      title: 'Hero subhead',
      type: 'text',
      rows: 2,
      group: 'hero',
    }),
    defineField({
      name: 'heroImage',
      title: 'Hero background image',
      type: 'image',
      group: 'hero',
      description:
        'Full-bleed photo behind the hero text. Pick a landscape shot; the page applies a dark gradient over the bottom for readability.',
      options: { hotspot: true },
      fields: [
        defineField({
          name: 'alt',
          title: 'Alt text',
          type: 'string',
          validation: (R) => R.required(),
        }),
      ],
    }),
    defineField({
      name: 'heroScriptAccent',
      title: 'Script-font accent word (optional)',
      type: 'string',
      group: 'hero',
      description:
        'A single word from the headline to render in the handwritten script accent font. Must be a whole word from the headline (capitals do not matter). Leave blank to skip.',
    }),

    defineField({
      name: 'formIntroNote',
      title: 'Form intro note',
      type: 'text',
      rows: 3,
      group: 'form',
      description: 'Pre-submit expectation note shown above the form.',
    }),
    defineField({
      name: 'formProjectTypeOptions',
      ...UNREAD,
      title: 'Project type dropdown options',
      type: 'array',
      group: 'form',
      description:
        'The options shown in the "Project type" dropdown on the contact form. Order matters. Examples: "A question", "Booking", "Something else".',
      of: [defineArrayMember({ type: 'string' })],
    }),
    defineField({
      name: 'formLocationOptions',
      ...UNREAD,
      title: 'Location dropdown options',
      type: 'array',
      group: 'form',
      description:
        'Cities shown in the "Location" dropdown. List in priority order. Leave blank to use the built-in defaults.',
      of: [defineArrayMember({ type: 'string' })],
    }),
    defineField({
      name: 'formBudgetOptions',
      ...UNREAD,
      title: 'Budget dropdown options',
      type: 'array',
      group: 'form',
      description:
        'Budget brackets shown on the form. The wording matters — keep the "Not sure yet" option so the form stays approachable. Leave blank and the form falls back to labeled placeholders, which is a prompt to fill this in rather than a usable default.',
      of: [defineArrayMember({ type: 'string' })],
    }),
    defineField({
      name: 'formTimelineOptions',
      ...UNREAD,
      title: 'Timeline dropdown options',
      type: 'array',
      group: 'form',
      description:
        'Timeline buckets shown on the form. Leave blank to use the built-in defaults (ASAP, 1–3 months, 3–6 months, 6+ months, Flexible).',
      of: [defineArrayMember({ type: 'string' })],
    }),
    defineField({
      name: 'formSourceOptions',
      ...UNREAD,
      title: '"How did you hear about us?" dropdown options',
      type: 'array',
      group: 'form',
      description:
        'Optional lead-source dropdown options. Useful for understanding where good leads come from over time. Leave blank to use the built-in defaults (Google, Instagram, Facebook, referrals, journal, Other), and replace those with the channels this business is actually findable on.',
      of: [defineArrayMember({ type: 'string' })],
    }),
    // Editor-defined questions. Leave this empty and the contact form is
    // exactly the built-in one. Add a question and YOUR questions replace the
    // studio-specific middle of the form (location, project type, budget,
    // timeline, message, source). The standard name, email, and phone boxes
    // always stay at the top, so a reply address is guaranteed either way.
    // Shaping and caps: src/lib/custom-form-fields.ts.
    defineField({
      name: 'formFields',
      ...UNREAD,
      title: 'Your own questions',
      type: 'array',
      group: 'form',
      description:
        'Optional. Write your own questions and they replace the built-in project questions. The name, email, and phone boxes always come first. Maximum 12 questions.',
      of: [defineArrayMember({ type: 'formQuestion' })],
      validation: (Rule) => Rule.max(12),
    }),
    defineField({
      name: 'bookingSittings',
      ...UNREAD,
      title: 'Sittings to choose from',
      type: 'array',
      group: 'form',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'bookingSitting',
          fields: [
            defineField({
              name: 'title',
              title: 'Name of the sitting',
              type: 'string',
              validation: (Rule) => Rule.required().max(60),
            }),
            defineField({
              name: 'line',
              title: 'One line about it',
              type: 'string',
              validation: (Rule) => Rule.max(140),
            }),
            defineField({
              name: 'image',
              title: 'Photo',
              type: 'image',
              options: { hotspot: true },
              fields: [defineField({ name: 'alt', title: 'Alt text', type: 'string' })],
            }),
          ],
          preview: { select: { title: 'title', subtitle: 'line', media: 'image' } },
        }),
      ],
      validation: (Rule) => Rule.max(6),
    }),
    defineField({
      name: 'bookingPortrait',
      title: 'Portrait beside the form',
      type: 'image',
      group: 'form',
      description:
        'A portrait of you beside the booking form. Upright works best. Once somebody picks who it is for, the picture of that session takes its place; those come from your Sessions page.',
      options: { hotspot: true },
      fields: [defineField({ name: 'alt', title: 'Alt text', type: 'string' })],
    }),
    defineField({
      name: 'bookingThanksNote',
      title: 'Thank-you note',
      type: 'text',
      rows: 3,
      group: 'form',
      description:
        'Shown after someone sends a booking request, above your signature. A sentence or two in your own words.',
    }),
    defineField({
      name: 'bookingSignature',
      title: 'Signature',
      type: 'string',
      group: 'form',
      description: 'How you sign the thank-you note, for example your first name.',
    }),
    defineField({
      name: 'whatToExpectEyebrow',
      ...UNREAD,
      title: '"What to expect" eyebrow',
      type: 'string',
      group: 'form',
      initialValue: 'What to Expect.',
    }),
    defineField({
      name: 'whatToExpectHeadline',
      ...UNREAD,
      title: '"What to expect" headline',
      type: 'string',
      group: 'form',
      initialValue: 'When you submit this form...',
    }),
    defineField({
      name: 'whatToExpectContent',
      ...UNREAD,
      title: '"What to expect" content',
      type: 'array',
      group: 'form',
      description: 'The "no automated sequence" copy.',
      of: [
        defineArrayMember({
          type: 'block',
          styles: [{ title: 'Paragraph', value: 'normal' }],
          marks: {
            decorators: [
              { title: 'Bold', value: 'strong' },
              { title: 'Italic', value: 'em' },
            ],
            annotations: [],
          },
        }),
      ],
    }),
    defineField({
      name: 'postInquiryRoadmap',
      title: 'Post-inquiry roadmap',
      type: 'array',
      group: 'form',
      description:
        'Numbered "what happens after you reach out" steps — the scannable version of the What to Expect content. Each step shows as a numbered item on the Contact page.',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'roadmapStep',
          fields: [
            defineField({
              name: 'title',
              title: 'Step title',
              type: 'string',
              description:
                'Short heading for this step. Example: "We review your inquiry within 48 hours."',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'body',
              title: 'Step detail',
              type: 'text',
              rows: 3,
              description:
                'A sentence or two with more detail about what happens in this step. Optional.',
            }),
            defineField({
              name: 'timeEstimate',
              title: 'Time estimate (optional)',
              type: 'string',
              description:
                'How long this step typically takes. Example: "Within 48 hours" or "1–2 weeks".',
            }),
          ],
          preview: {
            select: { title: 'title', timeEstimate: 'timeEstimate' },
            prepare: ({ title, timeEstimate }) => ({
              title: title ?? '(untitled step)',
              subtitle: timeEstimate ?? '',
            }),
          },
        }),
      ],
    }),

    defineField({
      name: 'schedulingLink',
      ...UNREAD,
      title: 'Scheduling link (Calendly)',
      type: 'url',
      group: 'form',
    }),
    defineField({
      name: 'schedulingLinkLabel',
      ...UNREAD,
      title: 'Scheduling link label',
      type: 'string',
      group: 'form',
      initialValue: 'Schedule a 20-minute discovery call.',
    }),
    defineField({
      name: 'availabilityNote',
      title: 'Availability note override',
      type: 'string',
      group: 'form',
      description: 'Optional override of siteSettings.availabilityStatus. Usually leave blank.',
    }),

    // The sitting guide's pictures (2027-01-01). Its words are code (src/data/sitting-guide.ts);
    // its pictures were whichever stories came first, which put a Halloween living room beside
    // "How to prepare". Empty, a chapter keeps a labelled stand-in.
    defineField({
      name: 'guidePhotos',
      title: 'Pictures in the sitting guide',
      type: 'object',
      group: 'guide',
      description: 'One for the front of the guide and one for each chapter. Upright works best.',
      options: { columns: 2 },
      fields: [
        photoField('cover', 'The front'),
        photoField('wear', 'I. What to wear'),
        photoField('prepare', 'II. How to prepare'),
        photoField('expect', 'III. What to expect'),
        photoField('after', 'IV. After the sitting'),
      ],
    }),

    // Every main page a page builder (card 190, ported from FBC Auburn). LEAVE THIS EMPTY and the
    // page draws exactly as it always has, from the Hero and form fields on the other tabs. Add
    // sections and the page is drawn from them instead: the contact form is a block you can move,
    // and you can put anything from the library above or below it.
    // scripts/main-pages-builder.mjs fills it from the old fields. Those fields are never
    // deleted (rule 16).
    defineField({
      name: 'pageBuilder',
      title: 'Page layout',
      type: 'array',
      group: 'pageBuilder',
      description:
        'Optional. Leave empty and this page keeps its usual layout (the Hero tab and the rest). Add sections to build the page yourself: drag to reorder, remove one to hide it, or add one from the library. Once this has sections it replaces the usual layout.',
      of: CONTACT_SECTION_TYPES,
      options: sectionArrayOptions,
      ...pageBuilderAuthoring,
    }),

    defineField({
      name: 'note',
      title: 'Editor note (not shown on the site)',
      type: 'text',
      rows: 3,
      description:
        'Internal-only reminder for editors. Anything you write here stays in Studio and never renders on the live page.',
    }),
  ],
  preview: { prepare: () => ({ title: 'Contact Page' }) },
});
