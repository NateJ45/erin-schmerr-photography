// Foundation, edit with care
// =============================================================================
// Studio URL helpers - shared by the repo-root sanity.config.ts, the desk
// structure, and (from Phase C) the Presentation location resolver.
// =============================================================================
// Extracted out of the old studio/sanity.config.ts when the studio folded into
// the root package (2026-08-28). Components import this small sibling module
// instead of reaching up to the repo-root config file, which keeps the config
// free to import them without a cycle.

import { site } from '../data/site.ts';

// -----------------------------------------------------------------------------
// Env access that works in BOTH bundlers. The sanity CLI defines
// process.env.SANITY_STUDIO_*; the EMBEDDED /studio (bundled by Astro/Vite) has
// no `process` global at all in the browser and exposes PUBLIC_* vars on
// import.meta.env instead. A bare `process.env.X` read would throw a
// ReferenceError the moment the embedded studio chunk evaluates.
// -----------------------------------------------------------------------------
export const envVal = (...names: string[]): string | undefined => {
  for (const n of names) {
    const fromProcess = typeof process !== 'undefined' ? process.env?.[n] : undefined;
    if (fromProcess) return fromProcess;
    const fromVite = (import.meta as { env?: Record<string, string | undefined> }).env?.[n];
    if (fromVite) return fromVite;
  }
  return undefined;
};

/**
 * The website's address for every "see it on the website" link in the Studio: an override
 * when one is set, the local server under `npm run dev`, else the address the public pages
 * use (src/data/site.ts, from brand.config.json).
 *
 * The built Studio must never depend on a variable here. Vite gives the browser only PUBLIC_*
 * names, so SANITY_STUDIO_PREVIEW_URL and the repo's SITE_URL never reach it, and until
 * 2026-12-19 every page link in the live Studio read localhost:4321.
 */
export function siteAddress(override: string | undefined, dev: boolean, siteUrl: string): string {
  return (override || (dev ? 'http://localhost:4321' : siteUrl)).replace(/\/+$/, '');
}

export const SITE_URL_FOR_PREVIEW = siteAddress(
  envVal('SANITY_STUDIO_PREVIEW_URL', 'PUBLIC_SITE_URL'),
  (import.meta as { env?: { DEV?: boolean } }).env?.DEV === true,
  site.url,
);

// Map doc _type -> live-site PATH (no host). Singletons get a fixed path;
// slug-based docs build it from the slug. Returns null for types with no public
// page of their own (siteSettings, businessInfo, the studio help documents).
//
// Two callers depend on this staying accurate: the "view it live" affordances
// in the Studio, and src/sanity/resolve.ts, which turns these paths into the
// Presentation tool's document <-> URL mapping.
export function pathForDoc(schemaType: string, doc: any): string | null {
  const slug = doc?.slug?.current;
  switch (schemaType) {
    // Core page singletons
    case 'homePage':
      return '/';
    // scaffold: about
    case 'aboutPage':
      return '/about';
    // scaffold:end
    case 'contactPage':
      return '/contact';
    case 'privacyPage':
      return '/privacy';
    case 'notFoundPage':
      return '/404';
    // Collections with their own detail route
    // scaffold: stories
    case 'story':
      return slug ? `/stories/${slug}` : '/stories';
    // scaffold:end
    // Collections that render inside a parent page
    // scaffold: testimonials
    case 'testimonial':
      return '/';
    // scaffold:end
    // scaffold: stories
    case 'collaborator':
      return '/stories';
    // scaffold:end
    // scaffold: press
    case 'publication':
      return '/press';
    // scaffold:end
    // Generic custom pages live at /<slug>.
    case 'page':
      return slug ? `/${slug}` : null;
    default:
      return null;
  }
}

/** Full URL on the preview/site base. */
export function urlForDoc(schemaType: string, doc: any): string | null {
  const path = pathForDoc(schemaType, doc);
  return path === null ? null : `${SITE_URL_FOR_PREVIEW}${path}`;
}
