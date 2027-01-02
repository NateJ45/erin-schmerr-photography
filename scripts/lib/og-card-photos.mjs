// Safe to edit by hand
// =============================================================================
// og-card-photos.mjs - which photographs each share card shows (2027-01-02)
// =============================================================================
// Erin's photographs live in Sanity and never in this repo, so the cards fetch them while the
// site builds. Every one is chosen in the Studio:
//   - every page of the site: the two in Site settings, "The two photographs on a shared link"
//   - About: the two its page opens with, so "Meet Erin" shows Erin and never a model
//   - a story: its own first two, the cover and the next one, as its page opens
// A stock stand-in can never turn up here: those are files in the repo, and Sanity holds only
// her own work.
//
// Her crop and focal point are followed, so a head is not cut off. Each picture is kept on disk
// next to the finished cards (node_modules/.cache/og-cards, which GitHub carries from one build
// to the next), so only a new one is downloaded.
//
// NEVER BREAKS A BUILD: no project, no network or a picture that is gone leaves the photographs
// out, and og-card-art.mjs draws the words on their own.
// =============================================================================

import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { createImageUrlBuilder } from '@sanity/image-url';
import { CARD } from './og-card-art.mjs';

const PHOTO = `{ asset, hotspot, crop }`;

export const CARD_QUERY = `{
  "site": *[_id == "siteSettings"][0]{
    "name": title,
    "place": *[_id == "businessInfo"][0].serviceAreas[0],
    "photos": [sharePhotos.shareLeft, sharePhotos.shareRight]${PHOTO}
  },
  // scaffold: about
  "about": *[_id == "aboutPage"][0].pageBuilder[_type == "aboutOpening"][0]{
    "photos": [image, imageRight]${PHOTO}
  },
  // scaffold:end
  // scaffold: stories
  "stories": *[_type == "story" && defined(slug.current)]{
    title, date,
    "photos": [cover, ...photos[0...4]]${PHOTO}
  },
  // scaffold:end
}`;

/** The first two different photographs in a list that may hold gaps and repeats. */
export function firstTwo(list) {
  const seen = new Set();
  const out = [];
  for (const photo of list ?? []) {
    const ref = photo?.asset?._ref;
    if (!ref || seen.has(ref)) continue;
    seen.add(ref);
    out.push(photo);
  }
  return out.slice(0, 2);
}

/** The year a story was made, for the pen line. */
export const yearOf = (date) => /^\d{4}/.exec(date ?? '')?.[0] ?? '';

/** The addresses of a card's pictures, cut to the shape they have on it. */
export function photoUrls(photos, { projectId, dataset }) {
  const two = firstTwo(photos);
  const width = two.length === 1 ? CARD.photo * 2 + CARD.seam : CARD.photo;
  return two.map((photo) =>
    createImageUrlBuilder({ projectId, dataset })
      .image(photo)
      .width(width)
      .height(CARD.height)
      .fit('crop')
      .format('jpg')
      .quality(90)
      .url(),
  );
}

/** One picture as a data: URI, from the disk when it is there. Null when it cannot be had. */
export async function readPhoto(url, dir, get = fetch) {
  const file = resolve(dir, `${createHash('sha256').update(url).digest('hex').slice(0, 20)}.jpg`);
  const uri = (bytes) => `data:image/jpeg;base64,${bytes.toString('base64')}`;
  if (existsSync(file)) return uri(readFileSync(file));
  for (let attempt = 1; attempt <= 2; attempt += 1) {
    try {
      const response = await get(url, { signal: AbortSignal.timeout(15_000) });
      if (!response.ok) throw new Error(`answered ${response.status}`);
      const bytes = Buffer.from(await response.arrayBuffer());
      mkdirSync(dir, { recursive: true });
      writeFileSync(file, bytes);
      return uri(bytes);
    } catch (err) {
      if (attempt === 2) console.warn(`Share cards: a photograph was left out, ${err.message}`);
    }
  }
  return null;
}

/**
 * Everything the cards need, fetched once.
 *
 * @param {{ client: import('@sanity/client').SanityClient | null, dir: string, get?: typeof fetch }} from
 * @returns {Promise<{ site: { name: string, place: string, photos: string[] }, about: string[], stories: Map<string, { pen: string, photos: string[] } | null> }>}
 */
export async function loadCards({ client, dir, get }) {
  const empty = { site: { name: '', place: '', photos: [] }, about: [], stories: new Map() };
  if (!client) return empty;
  const data = await client.fetch(CARD_QUERY).catch((err) => {
    console.warn(`Share cards: the photographs could not be read, ${err.message}`);
    return null;
  });
  if (!data) return empty;

  const { projectId, dataset } = client.config();
  // Both pictures or neither: half a pair would say something is missing.
  const pictures = async (photos) => {
    const urls = photoUrls(photos, { projectId, dataset });
    const read = await Promise.all(urls.map((url) => readPhoto(url, dir, get)));
    return read.every(Boolean) ? read : [];
  };
  // One photograph alone waits for the other.
  const pair = async (photos) => (firstTwo(photos).length === 2 ? pictures(photos) : []);

  const site = {
    name: data.site?.name?.trim() ?? '',
    place: data.site?.place?.trim() ?? '',
    photos: await pair(data.site?.photos),
  };
  const about = await pair(data.about?.photos);
  const stories = new Map();
  // scaffold: stories
  for (const story of data.stories ?? []) {
    const title = story.title?.trim();
    if (!title) continue;
    // The build asks for a card by its title. Two stories with one title cannot be told apart,
    // so both show the site's own pair rather than each other's photographs.
    if (stories.has(title)) stories.set(title, null);
    else stories.set(title, { pen: yearOf(story.date), photos: await pictures(story.photos) });
  }
  // scaffold:end
  return { site, about, stories };
}
