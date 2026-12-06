// Safe to edit by hand
// =============================================================================
// booking-label.ts - the one name for the booking action (2026-12-06)
// =============================================================================
// The funnel is consult-first, so every button that leads to /contact/ says the same
// thing: the header pill, the hero, the phone booking bar, the Sessions close, the
// footer, the 404 and the guide email. Before this the site said "Book a session",
// "Book your session" and "Reserve a complimentary consultation" for one click.
//
// A label typed in the Studio still wins wherever a block has its own button field;
// these are the defaults. scripts/set-booking-label.mjs moves the labels already stored
// in the dataset onto the same words.
// =============================================================================

/** The button label for every link to the consultation request. */
export const BOOK_LABEL = 'Book a consultation';

/** The longer headline form, with the accent word marked `_like this_` for SplitOpener. */
export const BOOK_HEADLINE = 'Book a complimentary _consultation_';

/** The headline as plain words (page titles, the Sessions close, the guide). */
export const BOOK_HEADLINE_PLAIN = 'Book a complimentary consultation';

/** The send button at the end of the request. */
export const BOOK_SUBMIT = 'Book my consultation';
