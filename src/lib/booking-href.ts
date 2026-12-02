// Safe to edit by hand
// =============================================================================
// booking-href: is this link a booking action? (direction E, 2026-12-02)
// =============================================================================
// Deep rose means "book" and nothing else (DESIGN.md, "Rose means book"). CtaLink asks this
// helper whether a button's target is a booking action; only then does a primary button take
// rose. Every other primary is the filled ink pill.
//
// Booking targets: the consultation request (/contact/), the guide's email capture (/guide/),
// and any in-page anchor named for booking (#book, #booking).
// =============================================================================

const BOOKING_PATHS = ['/contact', '/guide'];

export function isBookingHref(href: string | null | undefined): boolean {
  if (!href) return false;
  if (/#book(ing)?$/i.test(href)) return true;
  // Only same-site paths count; mailto:, tel: and other sites are never booking buttons.
  if (!href.startsWith('/')) return false;
  const path = href.split(/[?#]/)[0].replace(/\/+$/, '');
  return BOOKING_PATHS.some((p) => path === p || path.startsWith(`${p}/`));
}
