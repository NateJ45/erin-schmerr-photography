// Safe to edit by hand
// =============================================================================
// booking-photos.ts - the picture on each card of the booking form (2027-01-01)
// =============================================================================
// "Who is it for?" offers four cards. They used to borrow her story covers in whatever order the
// stories came, so the families' card showed a lone woman in black lace. Each card now shows
// the picture of the session it leads to, chosen once on the Sessions page: whoever pressed
// "Portraits" there meets the same picture here, and the tall photograph beside the form turns
// to it once the card is chosen. "Something else" takes the page's closing one.
//
// "Families" never borrows: with no family photograph it gets null, the card draws a labelled
// stand-in and the tall photograph stays her own portrait. The other three fall back to her own
// story covers.
// =============================================================================
import { kindForSession } from './booking-link.ts';
import { isHeld } from './public-words.ts';
import type { BookingKind } from './booking-message.ts';
import type { SanityImageObject } from './pageBuilder.types.ts';

type Photo = SanityImageObject | null;

export interface SessionPhotos {
  offers?: { name?: string | null; confirmed?: boolean | null; photo?: Photo }[] | null;
  close?: Photo;
}

const real = (p: unknown): Photo => ((p as Photo)?.asset ? (p as SanityImageObject) : null);

export function bookingPhotos(
  sessions: SessionPhotos | null | undefined,
  covers: readonly unknown[] = [],
): Record<BookingKind, Photo> {
  const of = (kind: BookingKind): Photo =>
    (sessions?.offers ?? [])
      .filter((o) => !isHeld(o) && !!o?.name && kindForSession(o.name) === kind)
      .map((o) => real(o.photo))
      .find(Boolean) ?? null;
  const hers = covers.map(real).filter(Boolean);
  return {
    family: of('family'),
    portrait: of('portrait') ?? hers[0] ?? null,
    creative: of('creative') ?? hers[1] ?? null,
    other: real(sessions?.close) ?? hers[2] ?? null,
  };
}
