// Safe to edit by hand
// =============================================================================
// booking-link.ts - a link into the request for one session (2026-12-06)
// =============================================================================
// A session row on the home (SessionScroll) or an offer on Sessions (SessionOffers) links
// straight into the consultation request with who it is for already chosen, so the form
// opens on chapter II (src/scripts/booking-form.ts reads ?topic=) and the session's name is
// carried into the story box (?about= gives "About Little ones: ").
//
// The kind is worked out from the session's name (rule 13: derived, never a field):
// "portrait" goes to the portrait questions, "model" or "creative" to the creative ones,
// anything else to the family ones, which is what most of her sessions are.
// =============================================================================

export type BookingKind = 'family' | 'portrait' | 'creative';

/** Which chapter II questions a session's name points at. */
export function kindForSession(name: string | null | undefined): BookingKind {
  const n = (name ?? '').toLowerCase();
  if (/portrait/.test(n)) return 'portrait';
  if (/model|creative|editorial/.test(n)) return 'creative';
  return 'family';
}

/**
 * The request's address for one session: `${base}?topic=<kind>&about=<name>`.
 * `base` is the booking page (default /contact/); any query it carried is dropped.
 */
export function sessionBookingHref(name: string | null | undefined, base = '/contact/'): string {
  const params = new URLSearchParams({ topic: kindForSession(name) });
  const about = name?.trim();
  if (about) params.set('about', about.slice(0, 120));
  return `${base.split('?')[0] || '/contact/'}?${params.toString()}`;
}
