// Safe to edit by hand
// =============================================================================
// set-home-families.mjs - the families-first home, direction E (2026-12-02)
// =============================================================================
// One-off content write, run after the PR that ships direction E has deployed:
//
//   1. homePage.pageBuilder becomes direction E's seven blocks, in order:
//      pairedHero -> meetBand -> sessionScroll -> miniSessions -> wallFeature
//      -> kindQuote -> pressContents.
//      No photographs are set, so every block draws the labelled stand-ins in
//      src/assets/placeholders/families/ until Erin adds her own. Words that need
//      her (prices, dates, places, how a session runs) stay as visible
//      placeholders, the same as DEFAULT_HOME_SECTIONS in src/data/defaultSections.ts,
//      so nothing on the live page is a made-up fact. An existing pressContents
//      block is kept as it is (her magazine list lives on the Press documents).
//   2. siteSettings.navItems becomes the families menu, each link with its
//      handwritten sublabel (navLink.sublabel): Sessions, Minis, Wall art, About,
//      Editorial.
//
// The Cinema blocks it takes off the home (coverHero, signedClose and the rest)
// keep their block types, so any can be added back from "+ Add item".
//
// Before anything else it writes both current documents, verbatim, to JSON files
// OUTSIDE the repo (default: ../_backups/ beside the repo folder, or
// --backup-dir <dir>), so either can be put back with scripts/restore-doc.mjs.
//
// Dry by default (rule 14). On `production` the write needs --apply AND
// NCS_PRODUCTION_WRITE=yes in the same command, under the write protocol in
// .claude/rules/data-scripts.md: back up, dry run, apply, verify, then rebuild.
//
//   node scripts/set-home-families.mjs                  # dry run: prints the plan
//   (PowerShell: $env:NCS_PRODUCTION_WRITE='yes'; node scripts/set-home-families.mjs --apply;
//    Remove-Item Env:NCS_PRODUCTION_WRITE)
// =============================================================================

import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const cta = (label, href) => ({ _type: 'ctaBlock', label, href });

/** Direction E's home, minus the press block (kept from the current page when there is one). */
export const FAMILY_BLOCKS = [
  {
    _type: 'pairedHero',
    _key: 'home-hero',
    words: ['Sunlit', 'Playful', 'Yours'],
    line: 'Placeholder: what you photograph, and where (West Chester and Cincinnati, Ohio).',
    cta: cta('Book a session', '/contact/'),
  },
  {
    _type: 'meetBand',
    _key: 'home-meet',
    label: 'Meet Erin',
    lead: 'Placeholder: one sentence on the photographs you make for families.',
    paragraphs: [
      'Placeholder: where sessions happen and how you work with children.',
      'Placeholder: what happens afterwards, the viewing, the prints and the album.',
    ],
    primaryCta: cta('See the sessions', '/#work'),
    secondaryCta: cta('More about me', '/about/'),
  },
  {
    _type: 'sessionScroll',
    _key: 'home-session',
    heading: 'One afternoon,',
    penWords: 'start to finish',
    intro: 'Placeholder: a sentence on scrolling through one whole session.',
    sessions: [
      {
        _type: 'sessionLine',
        _key: 'family',
        name: 'Family',
        note: 'Placeholder: length and light',
        price: 'from $[price]',
      },
      {
        _type: 'sessionLine',
        _key: 'little',
        name: 'Little ones',
        note: 'Placeholder: at their pace',
        price: 'from $[price]',
      },
      {
        _type: 'sessionLine',
        _key: 'signature',
        name: 'Signature fine art',
        note: 'Placeholder: styled, planned together',
        price: 'from $[price]',
      },
    ],
    cta: cta('Book your session', '/contact/'),
  },
  {
    _type: 'miniSessions',
    _key: 'home-minis',
    heading: 'Mini sessions',
    intro: 'Placeholder: how long a mini is and how often they run.',
    tiles: [
      {
        _type: 'miniTile',
        _key: 'summer',
        title: 'Summer meadow',
        when: '[date], [place]',
        bookingStatus: 'booked',
      },
      {
        _type: 'miniTile',
        _key: 'autumn',
        title: 'Autumn hillside',
        when: '[date], [place]',
        bookingStatus: 'open',
        link: cta('Book now', '/contact/'),
      },
      {
        _type: 'miniTile',
        _key: 'winter',
        title: 'Winter window light',
        when: '[date], at a family home',
        bookingStatus: 'list',
        link: cta('Join the list', '/contact/'),
      },
    ],
  },
  {
    _type: 'wallFeature',
    _key: 'home-wall',
    heading: 'Made for your walls',
    body: 'Placeholder: a sentence on the viewing, the framed prints and the album.',
    cta: cta('Prints and albums', '/contact/'),
  },
  { _type: 'kindQuote', _key: 'home-quote' },
];

const PRESS = { _type: 'pressContents', _key: 'home-press', heading: 'As published in' };

/** The header menu, each link with its handwritten sublabel. */
export const FAMILY_NAV = [
  ['sessions', 'Sessions', '/#work', 'the work'],
  ['minis', 'Minis', '/#minis', 'dates'],
  ['wall', 'Wall art', '/#wall', 'prints and albums'],
  ['about', 'About', '/about/', 'meet Erin'],
  ['editorial', 'Editorial', '/stories/', 'published'],
].map(([k, label, href, sublabel]) => ({
  _type: 'navLink',
  _key: `nav-${k}`,
  label,
  href,
  sublabel,
}));

/** Pure: the new home page builder and the plan as printable lines. */
export function planHome(doc) {
  const blocks = doc?.pageBuilder ?? [];
  const press = blocks.find((b) => b._type === 'pressContents') ?? PRESS;
  const next = [...FAMILY_BLOCKS, press];
  const show = (b) => `${b._type}:${b._key}`;
  const removed = blocks.filter((b) => !next.some((n) => n._key === b._key));
  return {
    next,
    same: JSON.stringify(blocks) === JSON.stringify(next),
    lines: [
      `  now:     ${blocks.map(show).join(', ') || '(empty)'}`,
      `  after:   ${next.map(show).join(', ')}`,
      `  off the home page: ${removed.map(show).join(', ') || 'none'}`,
    ],
  };
}

/** Pure: the new menu and the plan as printable lines. */
export function planNav(settings) {
  const items = settings?.navItems ?? [];
  const show = (i) => `${i.label ?? '?'}${i.sublabel ? ` (${i.sublabel})` : ''}`;
  return {
    next: FAMILY_NAV,
    same: JSON.stringify(items) === JSON.stringify(FAMILY_NAV),
    lines: [
      `  menu now:   ${items.map(show).join(', ') || '(empty: the built-in default menu)'}`,
      `  menu after: ${FAMILY_NAV.map(show).join(', ')}`,
    ],
  };
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;
if (isMain) await main();

async function main() {
  const { client, dataset, apply, done, ROOT } = await import('./lib/sanity-lib.mjs');
  const arg = (name) => {
    const i = process.argv.indexOf(name);
    return i > -1 ? process.argv[i + 1] : undefined;
  };
  // The repo's own folder, even from a worktree inside it: a backup there would be in the repo.
  const repoTop = ROOT.split(/[\\/]\.claude[\\/]worktrees[\\/]/)[0];
  const backupDir = resolve(arg('--backup-dir') ?? resolve(repoTop, '..', '_backups'));
  const inside = (dir, top) =>
    dir === top || dir.startsWith(top + '\\') || dir.startsWith(top + '/');
  if (inside(backupDir, repoTop) || inside(backupDir, ROOT)) {
    console.error(`The backup must live outside the repo, not in ${backupDir}.`);
    process.exit(1);
  }

  const home = await client.fetch('*[_id == "homePage"][0]');
  const settings = await client.fetch('*[_id == "siteSettings"][0]');
  if (!home) throw new Error(`No homePage document in ${dataset}.`);
  if (!settings) throw new Error(`No siteSettings document in ${dataset}.`);
  const h = planHome(home);
  const n = planNav(settings);
  console.log(`homePage in ${dataset}, revision ${home._rev}`);
  console.log(h.lines.join('\n'));
  console.log(`siteSettings in ${dataset}, revision ${settings._rev}`);
  console.log(n.lines.join('\n'));
  if (h.same && n.same) {
    console.log('Already in place; nothing to write.');
    done(0);
    return;
  }

  const stamp = new Date().toISOString().replace(/[:.]/g, '-');
  const file = resolve(backupDir, `home-families-${dataset}-${stamp}.json`);
  // The backup comes first; nothing is written unless it succeeded.
  await apply(`backup: write the current homePage and siteSettings to ${file}`, async () => {
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, JSON.stringify({ homePage: home, siteSettings: settings }, null, 2) + '\n');
  });
  // ifRevisionId: refuse if someone edited either document since the read above.
  if (!h.same) {
    await apply('homePage: set pageBuilder to direction E (seven blocks)', () =>
      client.patch('homePage').ifRevisionId(home._rev).set({ pageBuilder: h.next }).commit(),
    );
  }
  if (!n.same) {
    await apply('siteSettings: set navItems to the families menu with sublabels', () =>
      client.patch('siteSettings').ifRevisionId(settings._rev).set({ navItems: n.next }).commit(),
    );
  }
  done(2);
}
