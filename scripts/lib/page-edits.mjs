// =============================================================================
// page-edits.mjs - change stored content only where it still says what we think it says
// =============================================================================
// The shared half of scripts/finish-words.mjs and scripts/finish-pictures.mjs (2027-01-01).
//
// An edit is [path, expected, next]. A path step is a field name, the _key of an array item, or
// a number. The field is written only while it holds `expected`; anything else has been edited
// since, so it is left alone and reported. Running a script twice changes nothing, and a draft
// open in the Studio gets the same edits as the published page, so publishing it later cannot
// bring the old content back.
//
// `runEdits()` gives a script three ways to run, all from one list of edits:
//   (nothing)            the plan, printed; nothing written
//   --apply              on the dataset, behind sanity-lib.mjs's two gates; every document it
//                        touches is written verbatim to ../_backups/ first
//   --file <f> --apply   the same edits in an export (.ndjson, or the CI snapshot's .gz)
// =============================================================================
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gunzipSync, gzipSync } from 'node:zlib';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');

/** As `expected`: nothing stored there yet. As `next`: clear the field. */
export const EMPTY = undefined;
/** The values to expect when more than one version is about. */
export const any = (...values) => ({ any: values });

/** Keys in one order: Sanity does not give an object back in the order it was sent. */
const sorted = (v) =>
  Array.isArray(v)
    ? v.map(sorted)
    : v && typeof v === 'object'
      ? Object.fromEntries(
          Object.keys(v)
            .sort()
            .map((k) => [k, sorted(v[k])]),
        )
      : v;
const same = (a, b) => JSON.stringify(sorted(a)) === JSON.stringify(sorted(b));
const isKey = (parent, step) => Array.isArray(parent) && typeof step === 'string';
const into = (parent, step) =>
  isKey(parent, step) ? parent.find((x) => x?._key === step) : parent?.[step];

/** The value at a path, and whether its parent exists at all. */
export function read(doc, path) {
  let parent = doc;
  for (const step of path.slice(0, -1)) {
    parent = into(parent, step);
    if (parent === undefined || parent === null) return { found: false, value: undefined };
  }
  return { found: true, value: into(parent, path[path.length - 1]) };
}

/** The same path in Sanity's patch syntax. */
export function patchPath(doc, path) {
  let out = '';
  let parent = doc;
  for (const step of path) {
    if (isKey(parent, step)) out += `[_key=="${step}"]`;
    else if (typeof step === 'number') out += `[${step}]`;
    else out += `${out ? '.' : ''}${step}`;
    parent = into(parent, step);
  }
  return out;
}

function expects(expected, value) {
  if (typeof expected === 'function') return expected(value);
  if (expected === EMPTY) return value === undefined || value === null;
  if (expected && typeof expected === 'object' && expected.any) {
    return expected.any.some((one) => same(one, value));
  }
  return same(expected, value);
}

/** One document's plan: what to set, clear and insert, what is done already, what was edited. */
export function plan(doc, { edits = [], insert }) {
  const out = { set: {}, unset: [], insert: null, done: 0, skipped: [] };
  for (const [path, expected, next] of edits) {
    const { found, value } = read(doc, path);
    const name = patchPath(doc, path);
    if (!found) {
      out.skipped.push(`${name}: not on the page`);
    } else if (same(value, next) || (next === EMPTY && (value === null || value === ''))) {
      out.done += 1;
    } else if (!expects(expected, value)) {
      out.skipped.push(`${name}: now reads ${JSON.stringify(value)?.slice(0, 90)}`);
    } else if (next === EMPTY) {
      out.unset.push(name);
    } else {
      out.set[name] = next;
    }
  }
  if (insert) {
    const list = read(doc, insert.after.slice(0, -1)).value;
    if (Array.isArray(list)) {
      if (list.some((x) => x?._key === insert.item._key)) out.done += 1;
      else out.insert = { after: patchPath(doc, insert.after), item: insert.item };
    }
  }
  return out;
}

export const changes = (p) => Object.keys(p.set).length + p.unset.length + (p.insert ? 1 : 0);

/** The document with its plan carried out (for an export file, and the unit tests). */
export function carryOut(doc, spec) {
  const p = plan(doc, spec);
  const next = structuredClone(doc);
  for (const [path, , value] of spec.edits ?? []) {
    const name = patchPath(doc, path);
    if (!(name in p.set) && !p.unset.includes(name)) continue;
    const parent = path.slice(0, -1).reduce(into, next);
    const last = path[path.length - 1];
    if (value === EMPTY) delete parent[last];
    else if (isKey(parent, last)) parent[parent.findIndex((x) => x?._key === last)] = value;
    else parent[last] = value;
  }
  if (p.insert) {
    const list = read(next, spec.insert.after.slice(0, -1)).value;
    const at = list.findIndex((x) => x?._key === spec.insert.after.at(-1));
    list.splice(at + 1, 0, spec.insert.item);
  }
  return next;
}

function report(id, p) {
  console.log(`\n${id}: ${changes(p)} to change, ${p.done} already right`);
  for (const [k, v] of Object.entries(p.set)) {
    console.log(`  set    ${k}\n         ${JSON.stringify(v).slice(0, 200)}`);
  }
  for (const k of p.unset) console.log(`  clear  ${k}`);
  if (p.insert) console.log(`  add    ${p.insert.item.name ?? 'an item'} after ${p.insert.after}`);
  for (const s of p.skipped) console.log(`  LEFT ALONE  ${s}`);
}

/** The same edits in an export file: the CI snapshot, or a copy to look at locally. */
function runOnFile(file, write, specFor) {
  const raw = readFileSync(file);
  const zipped = file.endsWith('.gz');
  const lines = (zipped ? gunzipSync(raw) : raw).toString('utf8').split('\n');
  let n = 0;
  const out = lines.map((line) => {
    if (!line.trim()) return line;
    const doc = JSON.parse(line);
    const spec = specFor(doc);
    if (!spec) return line;
    const p = plan(doc, spec);
    if (changes(p) || p.skipped.length) report(doc._id, p);
    n += changes(p);
    return changes(p) ? JSON.stringify(carryOut(doc, spec)) : line;
  });
  if (write && n) {
    const text = Buffer.from(out.join('\n'), 'utf8');
    writeFileSync(file, zipped ? gzipSync(text, { level: 9 }) : text);
  }
  console.log(`\n${write ? 'WRITTEN to' : 'DRY RUN on'} ${file}: ${n} change(s).`);
}

async function runOnDataset({ name, query, params, specFor }) {
  const { client, dataset, APPLY, apply, done } = await import('./sanity-lib.mjs');
  // `raw`: the published documents and the drafts beside them.
  const docs = await client.fetch(query, params ?? {}, { perspective: 'raw' });
  const todo = docs
    .map((doc) => ({ doc, spec: specFor(doc) }))
    .filter(({ spec }) => spec)
    .map(({ doc, spec }) => ({ doc, p: plan(doc, spec) }))
    .sort((a, b) => a.doc._id.localeCompare(b.doc._id));
  for (const { doc, p } of todo) if (changes(p) || p.skipped.length) report(doc._id, p);
  const work = todo.filter(({ p }) => changes(p));
  if (APPLY && work.length) {
    const dir = resolve(ROOT, '..', '_backups');
    mkdirSync(dir, { recursive: true });
    const stamp = new Date().toISOString().replace(/[:.]/g, '-');
    const file = resolve(dir, `erin-${name}-${dataset}-${stamp}.json`);
    const copies = work.map(({ doc }) => doc);
    writeFileSync(file, JSON.stringify(copies, null, 2));
    console.log(`\nBacked up ${work.length} document(s) to ${file}`);
  }
  for (const { doc, p } of work) {
    await apply(`${doc._id}: ${changes(p)} change(s)`, () => {
      // ifRevisionId: refuse if someone edited the page since the read above.
      let patch = client.patch(doc._id).ifRevisionId(doc._rev);
      if (Object.keys(p.set).length) patch = patch.set(p.set);
      if (p.unset.length) patch = patch.unset(p.unset);
      if (p.insert) patch = patch.insert('after', p.insert.after, [p.insert.item]);
      return patch.commit();
    });
  }
  done(work.reduce((n, { p }) => n + changes(p), 0));
}

/**
 * Run a script's edits. `specFor(doc)` answers { edits, insert } for a document, or null to pass
 * it by. `query` and `params` fetch the documents to look at.
 */
export async function runEdits({ name, query, params, specFor, argv = process.argv }) {
  const at = argv.indexOf('--file');
  if (at > 0) runOnFile(resolve(argv[at + 1]), argv.includes('--apply'), specFor);
  else await runOnDataset({ name, query, params, specFor });
}
