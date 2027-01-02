// Safe to edit by hand
// "The sitting guide" (2026-11-20, phase 2 booking funnel): what to wear, how to prepare and
// what to expect, the lead magnet offered on /guide/ and read in full on /guide/read/.
//
// DRAFT COPY IN ERIN'S VOICE, written for her to approve or rewrite. Nothing here is copied
// from another photographer. A fact only she knows (how long a session runs, hair and makeup,
// when the photographs are seen) is never written here: the note names the `answer` she types
// in the Studio (src/lib/answers.ts), and with no answer the note leaves itself out. Read the
// guide through guideChapters(), never GUIDE.chapters alone. No prices or figures, ever.
//
// It is code rather than a Studio document on purpose for now: one long piece, edited rarely,
// and the pages, the email and the invitation all read the same file. If she wants to edit it
// herself, it moves to a singleton later.
import { answerText, type AnswerKey, type Answers } from '../lib/answers.ts';
import type { SanityImageObject } from '../lib/pageBuilder.types.ts';

/** Its pictures: the front, and one a chapter (Booking page in the Studio, "The sitting guide"). */
export type GuidePhotos = Partial<
  Record<'cover' | 'wear' | 'prepare' | 'expect' | 'after', SanityImageObject | null>
>;

export interface GuideNote {
  heading: string;
  /** The words. Empty when the note is only her answer. */
  body: string;
  /** Her own answer, added after the words once she has typed it. */
  answer?: AnswerKey;
}

export interface GuideChapter {
  id: string;
  numeral: string;
  title: string;
  /** The word of the title set in the display italic. */
  turn: string;
  /** One sentence under the title, also the preview's teaser. */
  lede: string;
  notes: GuideNote[];
}

export const GUIDE = {
  title: 'The sitting guide',
  /** The page and the email's one line. */
  dek: 'What to wear, how to prepare and what to expect, from your first message to the portrait on your wall.',
  /** The pull line on the preview, in her voice. */
  pull: 'You do not need to know how to pose. You only need to come as yourself, a little dressed up.',
  readPath: '/guide/read/',
  /** The last thing in it: what to have ready, each line drawn from a note in the chapters. */
  day: {
    id: 'day',
    title: 'On the day',
    pen: 'a short list',
    lede: 'A few small things. I look after the rest.',
    items: [
      'Everyone fed, and the little ones rested',
      'Two or three outfits, on hangers',
      'One small comfort for each child',
      'The pictures you saved',
      'Something warm, if we are outdoors',
    ],
  },
  chapters: [
    {
      id: 'wear',
      numeral: 'I',
      title: 'What to wear',
      turn: 'wear',
      lede: 'Start from a feeling, not an outfit, and let the clothes follow.',
      notes: [
        {
          heading: 'For a family, a palette',
          body: 'Choose two or three quiet colors and let each person wear their own version of them. Nobody needs to match, and the portrait looks calmer when nobody does.',
        },
        {
          heading: 'Texture over logos',
          body: 'Wool, lace, linen, velvet and soft old cotton all photograph beautifully. Big logos, neon and busy little prints pull the eye away from your face.',
        },
        {
          heading: 'Fit before new',
          body: 'Something that fits well and lets you move will always look better than something bought for the day and worn once.',
        },
        {
          heading: 'If you have a story in mind',
          body: 'Tell me the decade, the film or the book you keep coming back to, and we will build the clothes from there. A 1950s kitchen asks for something very different from a fairy-tale wood.',
        },
        {
          heading: 'Keep a few choices',
          body: 'Have two or three options ready, on hangers if you can, and we will choose together before we start.',
        },
        {
          heading: 'Borrowing something',
          body: 'I have a few vintage pieces of my own. If you are picturing a decade and have nothing to wear for it, ask me.',
        },
      ],
    },
    {
      id: 'prepare',
      numeral: 'II',
      title: 'How to prepare',
      turn: 'prepare',
      lede: 'A little looking, a good night’s sleep, and nothing new on your skin.',
      notes: [
        {
          heading: 'For little ones',
          body: 'Plan around naps, feed everyone well beforehand, and bring one small comfort along. A child who has eaten and slept is the easiest person in the world to photograph.',
        },
        {
          heading: 'Collect what moves you',
          body: 'Save a handful of pictures that make you feel something: paintings, film stills, a photograph of your grandmother. They tell me more than any description could.',
        },
        { heading: 'Hair and makeup', body: '', answer: 'answerHairMakeup' },
        {
          heading: 'If you dislike the camera',
          body: 'Plenty of people do. You do not need to know how to pose: I guide you the whole way, one small change at a time.',
        },
        {
          heading: 'The night before',
          body: 'Sleep, drink water, and skip any new skincare. Pack your choices, and something warm to wear between frames if we are outdoors.',
        },
      ],
    },
    {
      id: 'expect',
      numeral: 'III',
      title: 'What to expect',
      turn: 'expect',
      lede: 'Unhurried, quiet, and a little like playing dress-up.',
      notes: [
        {
          heading: 'Before the camera comes out',
          body: 'We start slowly. We look at your clothes together and talk through the plan once more, and only then do I pick up the camera.',
        },
        { heading: 'How long it takes', body: '', answer: 'answerSittingLength' },
        {
          heading: 'Light and place',
          body: 'Whether we are outdoors or in your home, we choose the place and the hour for the light. It matters more than anything else in the frame.',
        },
        {
          heading: 'Being guided',
          body: 'I will tell you where to stand, where to look and what to do with your hands. All you have to do is listen, breathe, and let it be a little fun.',
        },
      ],
    },
    {
      id: 'after',
      numeral: 'IV',
      title: 'After the sitting',
      turn: 'After',
      lede: 'A portrait is made to be kept, so we plan where it will live.',
      notes: [
        {
          heading: 'Seeing your portraits',
          body: 'We meet to look at them together, and you choose the ones for your walls and your album.',
          answer: 'answerViewing',
        },
        {
          heading: 'Made to be kept',
          body: 'A portrait belongs on a wall or in your hands, not in a folder on a phone. We will talk about what suits your home: one large print, a small group, or an album to pass down.',
        },
        {
          heading: 'Looking after prints',
          body: 'Hang them out of direct sun and keep albums somewhere dry. Good paper and good framing will outlast all of us.',
        },
      ],
    },
  ] satisfies GuideChapter[],
};

/** The guide as a visitor reads it: her answers in place, and a note with no words left out. */
export function guideChapters(answers: Answers | null | undefined): GuideChapter[] {
  return (GUIDE.chapters as GuideChapter[]).map((c) => ({
    ...c,
    notes: c.notes.flatMap((n) => {
      const said = n.answer ? answerText(answers, n.answer) : undefined;
      const body = [n.body, said].filter(Boolean).join(' ');
      return body ? [{ heading: n.heading, body }] : [];
    }),
  }));
}

/** "What to wear" with its turn word in the display italic: [before, turn, after]. */
export function splitTurn(title: string, turn: string): [string, string, string] {
  const at = title.indexOf(turn);
  if (at < 0) return [title, '', ''];
  return [title.slice(0, at), turn, title.slice(at + turn.length)];
}
