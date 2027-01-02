// Safe to edit by hand
// =============================================================================
// mini-list - people who want to hear about the next mini session dates (2027-01-02)
// =============================================================================
// The box in the home page's Mini sessions band ("Tell me when the next dates are out",
// src/components/funnel/MiniList.astro) keeps an email address, and a first name if one is given,
// in the CONTACT_DB database. The page promises one thing about it: Erin writes once, when the
// next dates are set, and then the address comes off the list. So a row holds nothing else, and
// the Studio's card (src/sanity/lightTable/MiniList.tsx) copies the addresses for her email and
// then takes off the people she has written to.
//
// It is not the newsletter: nothing is ever sent from here. And it is not a message, so it stays
// out of the Studio's inbox, where every row waits for an answer.
//
// MINI_LIST_DDL is the source of truth; migrations/0006_mini_list.sql carries a copy and
// mini-list.test.ts fails if the two differ (the rule for every table in that database).
// =============================================================================
import { looksAutomated } from './contact-submission.ts';
import { firstName } from './first-name.ts';
import { normalizeEmail } from './mail-send.ts';
import type { D1Database } from './mail-db.ts';

export const MINI_LIST_DDL = `
CREATE TABLE IF NOT EXISTS mini_list (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT NOT NULL UNIQUE,
  name TEXT,
  joined_at TEXT NOT NULL
);
`;

/** One person on the list, as the Studio's card shows them. */
export interface MiniListPerson {
  id: number;
  email: string;
  name: string | null;
  joined_at: string;
}

// -----------------------------------------------------------------------------
// Joining, behind /api/minis/
// -----------------------------------------------------------------------------

export interface JoinDeps {
  db: D1Database | null;
  /** True once this visitor has asked too often (src/lib/visitor-limit.ts). */
  tooMany: (now: number) => boolean;
  now?: () => Date;
}

export type JoinAnswer =
  { ok: true } | { ok: false; status: number; errors?: { email: string }; reason: string };

/**
 * Put one person on the list. Asking twice is one row, and answers the same, so the box never
 * tells a stranger whether an address was on it already.
 */
export async function joinMiniList(
  raw: Record<string, unknown>,
  { db, tooMany, now = () => new Date() }: JoinDeps,
): Promise<JoinAnswer> {
  const at = now();
  // A robot gets the same answer a person does (contact-submission.ts explains why).
  if (looksAutomated(raw, at.getTime()).automated) return { ok: true };
  const email = normalizeEmail(raw.email);
  if (!email) {
    const message = 'That email address does not look right.';
    return { ok: false, status: 422, errors: { email: message }, reason: 'email' };
  }
  if (tooMany(at.getTime())) return { ok: false, status: 429, reason: 'too many' };
  if (!db) return { ok: false, status: 502, reason: 'no CONTACT_DB binding' };
  try {
    await db
      .prepare(
        `INSERT INTO mini_list (email, name, joined_at) VALUES (?, ?, ?)
         ON CONFLICT (email) DO UPDATE SET name = COALESCE(excluded.name, name)`,
      )
      .bind(email, firstName(raw.name) || null, at.toISOString())
      .run();
    return { ok: true };
  } catch (err) {
    return { ok: false, status: 502, reason: String(err) };
  }
}

/** Where a form without JavaScript goes back to: one of this site's own pages, or home. */
export const pageToReturnTo = (raw: unknown): string =>
  typeof raw === 'string' && /^\/(?:[a-z0-9-]+\/)*$/.test(raw) ? raw : '/';

// -----------------------------------------------------------------------------
// The Studio's side, behind /api/studio/mini-list/
// -----------------------------------------------------------------------------

export interface MiniListStudioDeps {
  db: D1Database | null;
  /** Same origin AND a Sanity project member, or null (src/lib/studio-auth.ts). */
  verify: (request: Request) => Promise<{ id: string } | null>;
  sameOrigin: (request: Request) => boolean;
}

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
  });

/** As many as one answer carries, oldest first, so what is left over comes up next time. */
const LIMIT = 1000;

const everybody = async (db: D1Database): Promise<MiniListPerson[]> =>
  (
    await db
      .prepare('SELECT id, email, name, joined_at FROM mini_list ORDER BY id LIMIT ?')
      .bind(LIMIT)
      .all<MiniListPerson>()
  ).results ?? [];

const wholeNumber = (v: unknown): number | null =>
  typeof v === 'number' && Number.isSafeInteger(v) && v > 0 ? v : null;

/**
 * GET                    -> { ok, configured, people }, the longest waiting first
 * POST { told: <id> }    -> takes off everybody up to that id: the people whose addresses she
 *                           copied. Anyone who joined since she opened the card stays on.
 * POST { remove: <id> }  -> takes off one person who asked
 * Every method: same origin and a signed-in member first, before the database is looked at.
 */
export async function handleMiniListStudio(
  request: Request,
  deps: MiniListStudioDeps,
): Promise<Response> {
  if (!deps.sameOrigin(request)) return json({ ok: false, error: 'Not allowed.' }, 403);
  if (!(await deps.verify(request)))
    return json({ ok: false, error: 'Sign in to the Studio again, then try once more.' }, 401);
  const { db } = deps;
  if (!db) return json({ ok: true, configured: false, people: [] });

  try {
    if (request.method === 'GET')
      return json({ ok: true, configured: true, people: await everybody(db) });
    if (request.method !== 'POST') return json({ ok: false, error: 'Not allowed.' }, 405);

    const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
    const told = wholeNumber(body?.told);
    const one = wholeNumber(body?.remove);
    if ((told === null) === (one === null))
      return json({ ok: false, error: 'That request was not understood.' }, 400);
    await (
      told !== null
        ? db.prepare('DELETE FROM mini_list WHERE id <= ?').bind(told)
        : db.prepare('DELETE FROM mini_list WHERE id = ?').bind(one)
    ).run();
    return json({ ok: true, configured: true, people: await everybody(db) });
  } catch (err) {
    // The table arrives with migration 0006: until it is applied there is simply no list yet.
    if (/no such table/i.test(String(err)))
      return json({ ok: true, configured: false, people: [] });
    return json({ ok: false, error: 'The list did not answer. Try again in a minute.' }, 502);
  }
}
