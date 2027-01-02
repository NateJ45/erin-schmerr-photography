// The list for mini session dates, against real SQLite (src/lib/mail-sqlite.ts) and the real table.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { sqliteD1 } from './mail-sqlite.ts';
import {
  handleMiniListStudio,
  joinMiniList,
  MINI_LIST_DDL,
  pageToReturnTo,
  type MiniListPerson,
} from './mini-list.ts';
import { visitorLimit } from './visitor-limit.ts';

const never = () => false;
const fresh = () => sqliteD1(MINI_LIST_DDL);
const rows = (db: ReturnType<typeof fresh>) =>
  db.raw.prepare('SELECT email, name FROM mini_list ORDER BY id').all() as {
    email: string;
    name: string | null;
  }[];

test('the migration carries the same table as the code', () => {
  const sql = readFileSync(new URL('../../migrations/0006_mini_list.sql', import.meta.url), 'utf8');
  const words = sql.replace(/^--.*$/gm, '').trim();
  assert.equal(words, MINI_LIST_DDL.trim());
});

test('an email is kept in lower case, with the first name only', async () => {
  const db = fresh();
  const raw = { email: ' Megan@Example.com ', name: 'Megan <b>Smith' };
  assert.deepEqual(await joinMiniList(raw, { db, tooMany: never }), { ok: true });
  assert.deepEqual(
    rows(db).map((r) => ({ ...r })),
    [{ email: 'megan@example.com', name: 'Megan' }],
  );
});

test('asking twice is one row and answers the same, and a name given later is kept', async () => {
  const db = fresh();
  const deps = { db, tooMany: never };
  const first = await joinMiniList({ email: 'dana@example.com' }, deps);
  const second = await joinMiniList({ email: 'dana@example.com', name: 'Dana' }, deps);
  const third = await joinMiniList({ email: 'dana@example.com' }, deps);
  assert.deepEqual([first, second, third], [{ ok: true }, { ok: true }, { ok: true }]);
  assert.deepEqual(
    rows(db).map((r) => ({ ...r })),
    [{ email: 'dana@example.com', name: 'Dana' }],
  );
});

test('a bad address, a robot, too many goes and a missing database', async () => {
  const db = fresh();
  const bad = await joinMiniList({ email: 'not an address' }, { db, tooMany: never });
  assert.equal(!bad.ok && bad.status, 422);
  assert.ok(!bad.ok && bad.errors?.email);

  const robot = { email: 'robot@example.com', company: 'Spam Ltd' };
  assert.deepEqual(await joinMiniList(robot, { db, tooMany: never }), { ok: true });

  const often = await joinMiniList({ email: 'a@example.com' }, { db, tooMany: () => true });
  assert.equal(!often.ok && often.status, 429);

  // Said out loud, so the page can offer another way to ask; never a thank-you for nothing.
  const none = await joinMiniList({ email: 'a@example.com' }, { db: null, tooMany: never });
  assert.equal(!none.ok && none.status, 502);
  const noTable = await joinMiniList(
    { email: 'a@example.com' },
    { db: sqliteD1(''), tooMany: never },
  );
  assert.equal(!noTable.ok && noTable.status, 502);
  assert.deepEqual(rows(db), []);
});

test('without JavaScript the way back is a page of this site, never another address', () => {
  assert.equal(pageToReturnTo('/'), '/');
  assert.equal(pageToReturnTo('/sessions/'), '/sessions/');
  for (const other of ['//evil.example/', 'https://evil.example/', '/a b/', '/x', undefined, 7])
    assert.equal(pageToReturnTo(other), '/');
});

// ---- The Studio's side ------------------------------------------------------

const ask = (method = 'GET', body?: unknown) =>
  new Request('https://site.example/api/studio/mini-list/', {
    method,
    body: body === undefined ? undefined : JSON.stringify(body),
  });
const member = { sameOrigin: () => true, verify: async () => ({ id: 'erin' }) };
const read = async (res: Response) =>
  (await res.json()) as { ok: boolean; configured?: boolean; people?: MiniListPerson[] };

test('only a signed-in Studio member, from the same site, sees or changes the list', async () => {
  const db = fresh();
  await joinMiniList({ email: 'a@example.com' }, { db, tooMany: never });
  for (const method of ['GET', 'POST']) {
    const body = method === 'POST' ? { told: 9 } : undefined;
    const elsewhere = { ...member, db, sameOrigin: () => false };
    assert.equal((await handleMiniListStudio(ask(method, body), elsewhere)).status, 403);
    const stranger = { ...member, db, verify: async () => null };
    assert.equal((await handleMiniListStudio(ask(method, body), stranger)).status, 401);
  }
  assert.equal(rows(db).length, 1);
});

test('"I have written to them" takes off the people she copied and nobody who came after', async () => {
  const db = fresh();
  const deps = { db, tooMany: never };
  await joinMiniList({ email: 'a@example.com' }, deps);
  await joinMiniList({ email: 'b@example.com' }, deps);
  const seen = (await read(await handleMiniListStudio(ask(), { ...member, db }))).people!;
  assert.deepEqual(
    seen.map((p) => p.email),
    ['a@example.com', 'b@example.com'],
  );
  await joinMiniList({ email: 'late@example.com' }, deps);
  const told = ask('POST', { told: seen.at(-1)!.id });
  const left = await read(await handleMiniListStudio(told, { ...member, db }));
  assert.deepEqual(
    left.people!.map((p) => p.email),
    ['late@example.com'],
  );
});

test('one person can be taken off, and a request that says neither or both changes nothing', async () => {
  const db = fresh();
  const deps = { db, tooMany: never };
  await joinMiniList({ email: 'a@example.com' }, deps);
  await joinMiniList({ email: 'b@example.com' }, deps);
  for (const body of [{}, { told: 0 }, { told: '2' }, { told: 2, remove: 1 }, null]) {
    const res = await handleMiniListStudio(ask('POST', body), { ...member, db });
    assert.equal(res.status, 400);
  }
  assert.equal(rows(db).length, 2);
  await handleMiniListStudio(ask('POST', { remove: 1 }), { ...member, db });
  assert.deepEqual(
    rows(db).map((r) => r.email),
    ['b@example.com'],
  );
});

test('with no database, or before the migration, the Studio is told there is no list', async () => {
  for (const db of [null, sqliteD1('')]) {
    const body = await read(await handleMiniListStudio(ask(), { ...member, db }));
    assert.deepEqual(body, { ok: true, configured: false, people: [] });
  }
});

test('the limit counts one visitor at a time and forgets after its window', () => {
  const limited = visitorLimit({ windowMs: 1000, max: 2 });
  assert.deepEqual(
    [limited('a', 0), limited('a', 10), limited('a', 20), limited('b', 20), limited('a', 1500)],
    [false, false, true, false, false],
  );
});
