// Safe to edit by hand
// =============================================================================
// public-words - what a visitor may read, and what waits for Erin (2027-01-01)
// =============================================================================
// Nobody outside sees unfinished words. A line that still reads as a stand-in ("Placeholder:",
// "$[price]", "Client name"), and anything in the Studio whose "confirmed" box is switched off,
// leaves itself out of the public page. The Studio's Live preview still shows it, with a label
// saying what is needed (src/components/Gap.astro); the whole list is src/lib/still-needed.ts.
//
// Pure, unit tested in public-words.test.ts. Strings are stega-cleaned before they are compared
// and handed back as they came, so click-to-edit keeps working in the preview.
// =============================================================================
import { stegaClean } from '@sanity/client/stega';
import { plainText, realText, type QA } from './page-meta.ts';

/** True in the Studio's Live preview, where gaps are drawn instead of left out. */
export function inPreview(url: Pick<URL, 'pathname'>): boolean {
  return url.pathname.startsWith('/preview');
}

/** The stored words when they are finished, else undefined. */
export function publicText(value: unknown): string | undefined {
  if (typeof value !== 'string') return undefined;
  return realText(stegaClean(value)) ? value : undefined;
}

/** The finished lines of a list, in order. */
export function publicLines(values: readonly unknown[] | null | undefined): string[] {
  return (values ?? []).flatMap((v) => {
    const text = publicText(v);
    return text ? [text] : [];
  });
}

/**
 * Waiting for Erin to say it is right: its box is switched off. Absent counts as confirmed, so
 * nothing that was typed before the boxes existed disappears.
 */
export function isHeld(
  item: Record<string, unknown> | object | null | undefined,
  key = 'confirmed',
): boolean {
  return !!item && (item as Record<string, unknown>)[key] === false;
}

/** The items a visitor sees; in the preview, all of them. */
export function shownTo<T extends object>(
  items: readonly T[] | null | undefined,
  preview: boolean,
): T[] {
  return (items ?? []).filter((i) => i && (preview || !isHeld(i)));
}

/** Questions with a finished answer. */
export function answered<T extends QA>(items: readonly T[] | null | undefined): T[] {
  return (items ?? []).filter(
    (q) => publicText(q?.question) && publicText(stegaClean(plainText(q?.answer))),
  );
}

/**
 * For a component: the words to print on THIS page. A visitor gets finished words only; the
 * preview gets whatever is stored, so a stand-in can still be seen and clicked there.
 */
export function wordsFor(url: Pick<URL, 'pathname'>): (value: unknown) => string | undefined {
  const preview = inPreview(url);
  return (value) =>
    preview ? (typeof value === 'string' && value.trim() ? value : undefined) : publicText(value);
}
