// Safe to edit by hand
/**
 * The first word of a name somebody typed, for "Thank you, Megan": on one line, with no markup
 * and no comma left hanging ("Smith, Jane" gives "Smith"). Empty when there is none.
 */
export const firstName = (raw: unknown): string =>
  typeof raw === 'string'
    ? (raw
        .replace(/[\r\n<>]/g, ' ')
        .trim()
        .split(/\s+/)[0]
        ?.replace(/[^\p{L}\p{M}\p{N}]+$/u, '')
        .slice(0, 40) ?? '')
    : '';
