// Safe to edit by hand
// =============================================================================
// /api/studio/mini-list/ - the people waiting for the next mini dates, for the Studio
// =============================================================================
// Names and emails: same origin and a signed-in Studio member first, on every method, exactly as
// /api/studio/messages/ does. What each request does: handleMiniListStudio in src/lib/mini-list.ts.
// =============================================================================
import type { APIRoute } from 'astro';
import { mailEnv } from '@/lib/mail-env';
import { handleMiniListStudio } from '@/lib/mini-list';
import { bearerToken, isSameOrigin, verifyStudioUser } from '@/lib/studio-auth';

export const prerender = false;

const handler: APIRoute = async ({ request }) =>
  handleMiniListStudio(request, {
    db: mailEnv().CONTACT_DB ?? null,
    sameOrigin: isSameOrigin,
    verify: (req) => verifyStudioUser(bearerToken(req), import.meta.env.PUBLIC_SANITY_PROJECT_ID),
  });

export const GET = handler;
export const POST = handler;
export const ALL = handler;
