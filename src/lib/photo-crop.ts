// Safe to edit by hand
// =============================================================================
// photo-crop.ts - the Studio's crop, as the page needs to know it (2027-01-01)
// =============================================================================
// A crop set in the Studio changes the photo's SHAPE and moves its focal point, and the address
// Sanity builds already follows it. The page has to follow it as well: the box it reserves, the
// columns a story is laid out in, and where CSS aims when it trims. Before this, a cropped photo
// was drawn in the shape of the uncropped file, so it was trimmed a second time.
//
// Pure (no Astro, no Sanity client), so photo-crop.test.ts runs it under node --test.
// =============================================================================

export interface PhotoCrop {
  top?: number;
  bottom?: number;
  left?: number;
  right?: number;
}

const side = (n: unknown) => (typeof n === 'number' && n > 0 && n < 1 ? n : 0);

/** The share of the photo a crop keeps, across and down. No crop keeps all of it. */
export function cropKeep(crop: PhotoCrop | null | undefined): { across: number; down: number } {
  const across = 1 - side(crop?.left) - side(crop?.right);
  const down = 1 - side(crop?.top) - side(crop?.bottom);
  // A crop that keeps nothing is a mistake, not a shape.
  return { across: across > 0.01 ? across : 1, down: down > 0.01 ? down : 1 };
}

/** The photo's size once the crop is taken. */
export function croppedSize(
  size: { width: number; height: number },
  crop: PhotoCrop | null | undefined,
): { width: number; height: number } {
  const keep = cropKeep(crop);
  return {
    width: Math.round(size.width * keep.across),
    height: Math.round(size.height * keep.down),
  };
}

const clamp = (n: number) => Math.min(1, Math.max(0, n));

/**
 * The focal point inside the cropped photo, 0 to 1. Sanity stores it against the whole file, so
 * with a crop it has to be moved before CSS can aim at it. Null when none is set.
 */
export function focalPoint(
  hotspot: { x?: number; y?: number } | null | undefined,
  crop: PhotoCrop | null | undefined,
): { x: number; y: number } | null {
  if (typeof hotspot?.x !== 'number' || typeof hotspot?.y !== 'number') return null;
  const keep = cropKeep(crop);
  return {
    x: clamp((hotspot.x - (keep.across < 1 ? side(crop?.left) : 0)) / keep.across),
    y: clamp((hotspot.y - (keep.down < 1 ? side(crop?.top) : 0)) / keep.down),
  };
}

/**
 * The `object-position` that keeps the focal point in view: a CSS value, or undefined with none
 * set. `object-position: 50% 30%` lines up the photo's 30% line with the box's 30% line, so a
 * face keeps its place in the frame however much is trimmed.
 */
export function objectPosition(
  hotspot: { x?: number; y?: number } | null | undefined,
  crop: PhotoCrop | null | undefined,
): string | undefined {
  const at = focalPoint(hotspot, crop);
  return at ? `${(at.x * 100).toFixed(1)}% ${(at.y * 100).toFixed(1)}%` : undefined;
}
