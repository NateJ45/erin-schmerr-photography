// Safe to edit by hand
// A small limit on how often one visitor may use a form, kept in this Worker copy's memory. It
// stops a stuck button or a lazy script; a Cloudflare rate rule is the hard limit.

export interface VisitorLimit {
  windowMs: number;
  /** How many times inside that window are fine. */
  max: number;
}

/** `limited(visitor, now)` counts this time too, and is true once there have been too many. */
export function visitorLimit({ windowMs, max }: VisitorLimit) {
  const seen = new Map<string, number[]>();
  return (visitor: string, now: number): boolean => {
    const recent = (seen.get(visitor) ?? []).filter((t) => now - t < windowMs);
    recent.push(now);
    seen.set(visitor, recent);
    // Never let the memory of who asked grow without end.
    if (seen.size > 2000) seen.clear();
    return recent.length > max;
  };
}
