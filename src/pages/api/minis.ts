// Safe to edit by hand
// =============================================================================
// /api/minis/ - "Tell me when the next dates are out" (2027-01-02)
// =============================================================================
// Takes an email, and a first name if one is given, from MiniList.astro: JSON from the browser
// script, or a plain form post without JavaScript, which is answered with a 303 back to the page
// at #minis-sent or #minis-failed (nothing typed travels in the address).
//
// The rules (the table, the checks, asking twice) are in src/lib/mini-list.ts, where the unit
// tests reach them. Nothing is emailed from here: Erin writes to the list herself, from the card
// on the Studio's Home.
// =============================================================================
import type { APIRoute } from 'astro';
import { mailEnv } from '@/lib/mail-env';
import { joinMiniList, pageToReturnTo } from '@/lib/mini-list';
import { visitorLimit } from '@/lib/visitor-limit';

export const prerender = false;

const limited = visitorLimit({ windowMs: 15 * 60 * 1000, max: 8 });

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
  });

export const POST: APIRoute = async ({ request }) => {
  const isForm = !(request.headers.get('content-type') ?? '').includes('application/json');
  let raw: Record<string, unknown>;
  try {
    const read: unknown = isForm
      ? Object.fromEntries((await request.formData()).entries())
      : await request.json();
    raw = read && typeof read === 'object' ? (read as Record<string, unknown>) : {};
  } catch {
    raw = {};
  }

  const visitor = request.headers.get('cf-connecting-ip') ?? 'local';
  const answer = await joinMiniList(raw, {
    db: mailEnv().CONTACT_DB ?? null,
    tooMany: (now) => limited(visitor, now),
  });
  // The reason is for the log. It never holds the address.
  if (!answer.ok && answer.status >= 500) console.error('[minis] not stored:', answer.reason);

  if (isForm) {
    const hash = answer.ok ? 'minis-sent' : 'minis-failed';
    return new Response(null, {
      status: 303,
      headers: { location: `${pageToReturnTo(raw.page)}#${hash}`, 'cache-control': 'no-store' },
    });
  }
  return answer.ok ? json({ ok: true }) : json({ ok: false, errors: answer.errors }, answer.status);
};

/** Anything but POST: a person opening the address lands on the band itself. */
export const ALL: APIRoute = () =>
  new Response(null, { status: 303, headers: { location: '/#minis' } });
