// Safe to edit by hand
// The booking funnel's own words (2026-11-20, phase 2): the consultation page's promises, its
// three steps, the cards of chapter I and the questions beside the form. DRAFTS in Erin's voice
// for her to approve or rewrite (docs/PENDING.md, "The consultation page"). Nothing is copied
// from another photographer, and nothing here names a price.
//
// A fact only she knows is never written here: it is an answer she types in the Studio
// (src/lib/answers.ts), and its line is left out until she has (2027-01-01). Her own steps,
// typed in the Studio (Contact page, "Post-inquiry roadmap"), replace STEPS automatically.

import type { AnswerKey } from '@/lib/answers';
import type { BookingKind } from '@/lib/booking-message';

/** Beside the headline. Her reply time joins them once she has typed it. */
export const PROMISES = ['Complimentary', 'No obligation'];

/** "What happens next" (2026-12-02, PR C): three short steps in the sage panel, used until
 *  she writes her own (the first three of hers are shown). */
export const STEPS = [
  {
    title: 'We talk',
    body: 'A relaxed, free conversation about who the portrait is for and what you picture.',
  },
  {
    title: 'We plan',
    body: 'Clothes, place and light, chosen together, with the sitting guide to hand.',
  },
  {
    title: 'The sitting',
    body: 'Outdoors or in your own home, unhurried and guided. Afterwards we choose the portraits you love, together.',
  },
];

/** Chapter I: one line under each kind. */
export const KIND_LINES: Record<BookingKind, string> = {
  family: 'Children, parents, grandparents, the whole table.',
  portrait: 'A portrait of you, for a milestone or for no reason at all.',
  creative: 'For models, artists and anyone with an idea.',
  other: 'Tell me the idea and we will find its shape together.',
};

/**
 * When a form could not go (DidNotSend.astro, 2027-01-02): one title, one sentence for what
 * happened, then the way out. The button the person pressed says `again` until it works.
 */
export const NOT_SENT = {
  title: 'That did not send.',
  offline:
    'It looks like you are offline. Your answers are still here, so try again once you are back on.',
  dropped:
    'The connection dropped on the way. Your answers are still here, so nothing needs typing twice.',
  broke:
    'Something went wrong on my side, not yours. Your answers are still here, so nothing needs typing twice.',
  /** Without JavaScript the page has been loaded again, so the answers are one page back. */
  plain:
    'Go back one page and your answers should still be there. Check that you chose who it is for and gave your name and email, then send it again.',
  again: 'Try again',
  wayOut: 'Or send me a message:',
};

/**
 * The box for somebody who wants a mini session and finds no date that suits (MiniList.astro).
 * `promise` is what really happens: Erin writes to the list herself, once, and then takes the
 * addresses off it in the Studio. Change it only if that changes.
 */
export const MINI_LIST = {
  title: 'Tell me when the next dates are out',
  send: 'Put me on the list',
  promise:
    'I write to you once, when the dates are set, and then take your address off the list. I never share it.',
  done: 'You are on the list.',
  next: 'You will hear from me once, when the next dates are set.',
  /** Without JavaScript the box has been loaded again, so it is empty. */
  failed: 'Check that your email address is right, then put yourself on the list again.',
};

export interface Question {
  q: string;
  /** The answer, or empty when it is one of hers (`answer`). */
  a: string;
  /** Hers to type in the Studio; the question is left out until she has. */
  answer?: AnswerKey;
  /** A link at the end of the answer. */
  link?: { label: string; href: string };
}

/** Beside the form (under it on a phone). */
export const QUESTIONS: Question[] = [
  {
    q: 'Is the consultation really free?',
    a: 'Yes. It is a conversation, not a sales call, and you are under no obligation to book anything afterwards.',
  },
  {
    q: 'How long is it, and where?',
    a: '',
    answer: 'answerConsultation',
  },
  {
    q: 'Where do sittings happen?',
    a: 'Outdoors or in your own home, around Cincinnati and West Chester, Ohio. We choose the place together, from a field at dusk to your own living room.',
  },
  {
    q: 'What if I do not know what I want yet?',
    a: 'That is what the consultation is for. Bring a feeling, a photograph you love, or nothing at all, and we will find it together.',
  },
  {
    q: 'What should we wear?',
    a: 'The sitting guide covers it: what to wear, how to prepare and what to expect on the day.',
    link: { label: 'Get the sitting guide', href: '/guide/' },
  },
];
