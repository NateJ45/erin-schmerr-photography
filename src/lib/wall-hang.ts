// scaffold-file: sessions
// Safe to edit by hand
// =============================================================================
// wall-hang.ts - how her photographs hang on the drawn wall of /sessions/ (2027-01-02)
// =============================================================================
// "Wall art" in the menu used to lead to a family outdoors: nothing on a wall. The Heirlooms
// section now draws one (WallRoom.astro): a plain wall over a sofa, with her own photographs in
// frames. Everything on it is measured in INCHES, up from the floor and out from the middle of the
// sofa, so one drawing does two jobs:
//   - three ways to hang them (one large, a pair, a row). No sizes and no numbers: those are
//     chosen with Erin at the viewing.
//   - once Erin has typed the sizes she sells and ticked that they are hers, each size at its true
//     scale over the same sofa.
//
// Each photograph keeps its own shape; nothing here crops one. Pure (no Astro, no Sanity client),
// so wall-hang.test.ts runs it under node --test.
// =============================================================================
import { scaleSizes, type WallSize } from './sessions.ts';

/** The room, in inches. */
export const ROOM = {
  /** Where the drawing is cut off at the foot, above the floor. */
  cut: 14,
  /** Where the sofa's back ends. */
  sofaTop: 32,
  /** The least wall between the sofa and a frame. */
  clear: 7,
  /** The middle of a picture, at eye level. */
  eyeLine: 60,
  /** Wall left free above the tallest picture. */
  above: 9,
  /** Mat and frame, on each side of the photograph. */
  border: 3,
  /** Between two frames. */
  gap: 4,
  /** The widest a group hangs: a little less than the sofa. */
  widest: 70,
} as const;

/** One frame on the wall: its middle (out from the sofa's middle, up from the floor) and size. */
export interface Hung {
  x: number;
  y: number;
  w: number;
  h: number;
}

/** One way to hang the photographs, as the visitor picks it. */
export interface Hanging {
  key: string;
  label: string;
  frames: Hung[];
}

/** How many photographs each way takes, and how tall its frames are. */
const WAYS = [
  { key: 'one', label: 'One large', count: 1, tall: 50 },
  { key: 'pair', label: 'A pair', count: 2, tall: 39 },
  { key: 'row', label: 'A row', count: 3, tall: 31 },
] as const;

const middle = (h: number) => Math.max(ROOM.eyeLine, ROOM.sofaTop + ROOM.clear + h / 2);

/** Photographs side by side at one height, centred over the sofa. A ratio is width over height. */
export function hang(ratios: number[], tall: number): Hung[] {
  const count = ratios.length;
  if (count === 0) return [];
  const borders = 2 * ROOM.border;
  const spread = ratios.reduce((sum, ratio) => sum + ratio, 0);
  const room = ROOM.widest - count * borders - (count - 1) * ROOM.gap;
  const photo = Math.min(tall - borders, room / spread);
  const widths = ratios.map((ratio) => ratio * photo + borders);
  const total = widths.reduce((sum, w) => sum + w, 0) + (count - 1) * ROOM.gap;
  const h = photo + borders;
  let left = -total / 2;
  return widths.map((w) => {
    const x = left + w / 2;
    left += w + ROOM.gap;
    return { x, y: middle(h), w, h };
  });
}

/** The ways that can be hung with this many photographs, in the order they are offered. */
export function waysToHang(ratios: number[]): Hanging[] {
  return WAYS.filter((way) => way.count <= ratios.length).map(({ key, label, count, tall }) => ({
    key,
    label,
    frames: hang(ratios.slice(0, count), tall),
  }));
}

/**
 * Her sizes, each with the first photograph at its true scale. A photograph that lies the other
 * way turns the size with it. A size without both numbers cannot be drawn and is not offered here.
 */
export function sizesToHang(sizes: WallSize[] | null | undefined, ratio = 0.8): Hanging[] {
  return scaleSizes(sizes)
    .filter((size) => size.drawn)
    .map((size, i) => {
      const [short, long] = [size.width!, size.height!].sort((a, b) => a - b);
      const [w, h] = ratio > 1 ? [long, short] : [short, long];
      const tall = h + 2 * ROOM.border;
      return {
        key: `size-${i + 1}`,
        label: size.name!.trim(),
        frames: [{ x: 0, y: middle(tall), w: w + 2 * ROOM.border, h: tall }],
      };
    });
}

/** How far up the wall goes, so the tallest picture still has wall above it. */
export function wallTop(ways: Hanging[]): number {
  const tops = ways.flatMap((way) => way.frames.map((f) => f.y + f.h / 2));
  return Math.max(0, ...tops) + ROOM.above;
}

const inches = (n: number) => String(Math.round(n * 100) / 100);

/** One frame's place as the custom properties the styles draw it with, or out of sight. */
const place = (f: Hung, hangs: boolean) =>
  `--x: ${inches(f.x)}; --y: ${inches(f.y)}; --w: ${inches(f.w)}; --h: ${inches(f.h)}; ${
    hangs ? 'opacity: 1; visibility: visible' : 'opacity: 0; visibility: hidden'
  }`;

/**
 * The style rules that hang the frames: how they start, then one set for each way somebody can
 * pick, so it works without JavaScript (and, in a browser without :has, simply stays as it starts).
 * Made of our own keys and of numbers only; nothing typed in the Studio ends up in them.
 */
export function hangRules(
  id: string,
  ways: Hanging[],
  start: Hanging,
  photographs: number,
): string {
  const set = (within: string, way: Hanging) =>
    Array.from({ length: photographs }, (_, i) => {
      // One that does not hang waits behind the last one that does, so it slides out from there.
      const at = way.frames[i] ?? way.frames[way.frames.length - 1];
      return `${within} .sx-frame:nth-of-type(${i + 1}) { ${place(at, i < way.frames.length)} }`;
    });
  return [
    ...set(`#${id}`, start),
    ...ways.flatMap((way) => set(`#${id}:has([value="${way.key}"]:checked)`, way)),
  ].join('\n');
}
