// Safe to edit by hand. How to write an entry: docs/agent/studio-guides.md, "The glossary".

import type { GlossaryEntry } from '../../lib/guide-glossary.ts';

/** This site's own words. An entry with the same `word` as a shared one replaces what it gives. */
export const GLOSSARY: GlossaryEntry[] = [
  {
    word: 'Story',
    means:
      'One shoot on the website: its photos in order, a cover, and everyone who helped make it.',
    guide: 'add-a-story',
  },
  {
    word: 'Cover photo',
    means: 'The photo that opens a story and stands for it everywhere else on the website.',
    also: ['cover'],
    guide: 'choose-a-cover',
  },
  {
    word: 'Cut-out',
    means:
      'The person in a cover photo with the background taken away. It is made for you from the cover.',
    also: ['cutout'],
    guide: 'choose-a-cover',
  },
  {
    word: 'Short line',
    means:
      'One sentence under the title of a story. Google shows it too, unless you write something else.',
    guide: 'add-a-story',
  },
  {
    word: 'Credit',
    means: 'A line on a story that names a person and what they did, like makeup or styling.',
    guide: 'credit-people',
  },
  {
    word: 'Usual role',
    means:
      'What a person mostly does. A credit uses it when you leave the role on the story empty.',
    guide: 'credit-people',
  },
  {
    word: 'Featured',
    means:
      'Marked to come first. Featured stories and kind words are picked before the others where the website shows only a few.',
    guide: 'order-stories',
  },
  {
    word: 'Archive',
    means:
      'On the website, the page that shows photos from every story on one wall. In the menu of a page you built, Archive puts that page away.',
    more: 'Every story photo is in it unless you untick Show in the archive on that photo.',
    guide: 'leave-out-of-archive',
  },
  {
    word: 'Photo library',
    means: 'Every picture ever uploaded to this website, in one place.',
    guide: 'photo-library',
  },
  {
    word: 'Caption',
    means: 'A short line that everyone can read under a photo. It is not the same as alt text.',
    guide: 'images-and-alt',
  },
  {
    word: 'Tear sheet',
    means: 'A photo or scan of the magazine page your work was printed on.',
    guide: 'add-a-magazine',
  },
  {
    word: 'Kind words',
    means: 'What someone you photographed wrote about you, shown on the website with their name.',
    guide: 'add-kind-words',
  },
  {
    word: 'Confirmed',
    means:
      'A box you tick when something is true and fine to show. Until then the website marks it as not confirmed yet.',
    guide: 'add-kind-words',
  },
  {
    word: 'Placeholder',
    means: 'Words or a picture holding a spot until the real one is in.',
  },
  {
    word: 'Mini session',
    means: 'A short sitting on a set day and place, booked in slots.',
    also: ['mini', 'mini date'],
    guide: 'mini-sessions',
  },
  {
    word: 'Sitting',
    means: 'One booked photo session.',
  },
  {
    word: 'Offer',
    means:
      'One kind of session on the Sessions page, with its photo, what it includes and where its price starts.',
    guide: 'sessions-and-prices',
  },
  {
    word: 'Tier',
    means: 'One size of an offer, shown beside the others so people can compare them.',
    guide: 'sessions-and-prices',
  },
  {
    word: 'Request',
    means: 'A message somebody sent through the form on the booking page.',
    also: ['booking request'],
    guide: 'messages',
  },
  {
    word: 'Notice',
    means: 'One line across the top of every page, until a day you pick.',
    guide: 'put-up-a-notice',
  },
  {
    word: 'Website update',
    means:
      'The few minutes after you publish, while the website is built again with your change in it.',
    guide: 'website-status',
  },
];

/** Shared words this Studio has no use for, by `word`. */
export const GLOSSARY_LEAVE_OUT: string[] = [];
