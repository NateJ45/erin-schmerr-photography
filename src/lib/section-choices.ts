// Safe to edit by hand
// =============================================================================
// section-choices - which blocks "Add a section" offers on this site
// =============================================================================
// Two rules, used by every sections list in the Studio, the shared interface's
// (src/sanity/siteSectionLists.tsx) and the plain one it stands in for:
//
//   1. Only this site's own blocks are offered. The starter's general blocks are
//      still ACCEPTED, so an older page opens and renders, but not offered.
//   2. The Sessions page offers the Sessions blocks only, plus any type it holds.
//
// Nothing here changes the schema: it only shortens a menu.
// =============================================================================

interface Group {
  name: string;
  title?: string;
  of?: string[];
}
/** The parts of a Sanity array type this reads. */
export interface ListType {
  of?: { name: string }[];
  options?: object;
}

/**
 * Rule 1. A list with none of the site's blocks keeps its full list, not an empty menu.
 * `present`: types already on the page. The shared list needs them in `of` to draw their rows;
 * `offeredTypes` below is what keeps them off the menu there.
 */
export function siteChoices<T extends ListType>(
  list: T,
  site: ReadonlySet<string>,
  present: readonly string[] = [],
): T {
  const all = list.of ?? [];
  if (!all.some((t) => site.has(t.name))) return list;
  return { ...list, of: all.filter((t) => site.has(t.name) || present.includes(t.name)) } as T;
}

/** Rule 2: `only`, plus what the page already holds, in the list and in the menu's groups. */
export function narrowedChoices<T extends ListType>(
  list: T,
  only: readonly string[],
  present: readonly string[],
): T {
  const keep = new Set([...only, ...present]);
  const options = (list.options ?? {}) as { insertMenu?: { groups?: Group[] } };
  const menu = options.insertMenu;
  const groups = (menu?.groups ?? [])
    .map((g) => ({ ...g, of: (g.of ?? []).filter((n) => keep.has(n)) }))
    .filter((g) => g.of.length > 0);
  return {
    ...list,
    of: (list.of ?? []).filter((t) => keep.has(t.name)),
    options: { ...options, insertMenu: menu ? { ...menu, groups } : menu },
  } as T;
}

/**
 * Both rules as the shared interface asks for them (`sections.allow` in studioInterface.config.ts):
 * the types that can be added to a page. The form, a paste and the outline beside the live
 * preview all follow it.
 */
export function offeredTypes(
  site: ReadonlySet<string>,
  only?: readonly string[],
  present: readonly string[] = [],
): string[] {
  if (!only) return [...site];
  return [...new Set([...only, ...present])].filter((t) => site.has(t));
}
