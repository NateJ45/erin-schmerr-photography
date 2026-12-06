// Safe to edit by hand
// =============================================================================
// set-booking-label.mjs - one name for the booking action in the dataset (2026-12-06)
// =============================================================================
// The code's defaults moved to src/data/booking-label.ts ("Book a consultation"). Some
// buttons carry a label typed in the Studio, so the live site still said "Book a session",
// "Book this session", "Ask about this session" and "Reserve a consultation" for one click.
// This walks every published and draft document and replaces a string field ONLY when its
// whole value is one of the old wordings below, so nothing a person wrote around them moves.
// "Ask about prints" is a different action and stays.
//
// Before anything else it writes every document it will change, verbatim, to a JSON file
// OUTSIDE the repo (default: ../_backups/ beside the repo folder, or --backup-dir <dir>), so
// each can be put back with scripts/restore-doc.mjs.
//
// Dry by default (rule 14). On `production` the write needs --apply AND
// NCS_PRODUCTION_WRITE=yes in the same command (.claude/rules/data-scripts.md):
//   node scripts/set-booking-label.mjs                  # dry run: prints the plan
//   (PowerShell: $env:NCS_PRODUCTION_WRITE='yes'; node scripts/set-booking-label.mjs --apply;
//    Remove-Item Env:NCS_PRODUCTION_WRITE)
// Then rebuild (content is statically built, rule 6).
// =============================================================================

import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

/** Whole-value replacements. Keys are the old wordings, exactly as stored. */
export const RELABEL = {
  'Book a session': 'Book a consultation',
  'Book your session': 'Book a consultation',
  'Book this session': 'Book a consultation',
  'Ask about this session': 'Book a consultation',
  'Reserve a consultation': 'Book a consultation',
  'Reserve a complimentary consultation': 'Book a complimentary consultation',
  'Reserve a complimentary _consultation_': 'Book a complimentary _consultation_',
  'Reserve my consultation': 'Book my consultation',
};

/**
 * Every string in `doc` whose whole value is an old wording, as a Sanity patch path and the
 * new value. Array members are addressed by `_key` (as the Studio does), else by index.
 * System fields (`_id`, `_type`, `_rev`, `_key`, ...) are never touched.
 */
export function planRelabel(doc) {
  const out = [];
  const walk = (value, path) => {
    if (typeof value === 'string') {
      if (Object.hasOwn(RELABEL, value) && path)
        out.push({ path, from: value, to: RELABEL[value] });
      return;
    }
    if (Array.isArray(value)) {
      value.forEach((item, i) => {
        const seg =
          item && typeof item === 'object' && item._key ? `[_key=="${item._key}"]` : `[${i}]`;
        walk(item, `${path}${seg}`);
      });
      return;
    }
    if (value && typeof value === 'object') {
      for (const [k, v] of Object.entries(value)) {
        if (k.startsWith('_')) continue;
        walk(v, path ? `${path}.${k}` : k);
      }
    }
  };
  walk(doc, '');
  return out;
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

  // Published and drafts; never release versions or system documents.
  const olds = Object.keys(RELABEL);
  const docs = await client.fetch(
    `*[!(_id in path("versions.**")) && !(_id in path("_.**")) && !(_type match "sanity.*")]`,
  );
  const plans = docs
    .map((doc) => ({ doc, edits: planRelabel(doc) }))
    .filter((p) => p.edits.length > 0);

  console.log(`${docs.length} documents in ${dataset}; ${plans.length} carry an old wording.`);
  for (const { doc, edits } of plans) {
    console.log(`  ${doc._id} (${doc._type})`);
    for (const e of edits) console.log(`    ${e.path}: "${e.from}" -> "${e.to}"`);
  }
  if (!plans.length) {
    console.log(`Nothing to do (looked for: ${olds.join(', ')}).`);
    done(0);
    return;
  }

  const stamp = new Date().toISOString().replace(/[:.]/g, '-');
  const file = resolve(backupDir, `booking-label-${dataset}-${stamp}.json`);
  // The backup comes first; nothing is written unless it succeeded.
  await apply(`backup: write ${plans.length} document(s) to ${file}`, async () => {
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(
      file,
      JSON.stringify(
        plans.map((p) => p.doc),
        null,
        2,
      ) + '\n',
    );
  });

  let n = 0;
  for (const { doc, edits } of plans) {
    const set = Object.fromEntries(edits.map((e) => [e.path, e.to]));
    n += edits.length;
    await apply(`patch ${doc._id}: ${edits.length} label(s)`, async () => {
      await client.patch(doc._id).ifRevisionId(doc._rev).set(set).commit();
    });
  }
  done(n);
}
