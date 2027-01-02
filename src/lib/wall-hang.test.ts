// scaffold-file: sessions
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { ROOM, hang, hangRules, sizesToHang, wallTop, waysToHang } from './wall-hang.ts';

const near = (a: number, b: number) => assert.ok(Math.abs(a - b) < 0.01, `${a} is not ${b}`);
const PORTRAIT = 4 / 5;
const SLIM = 2 / 3;
const WIDE = 3 / 2;

describe('hang', () => {
  it('centres one photograph over the sofa in its own shape', () => {
    const [f] = hang([PORTRAIT], 43);
    near(f.x, 0);
    near((f.w - 2 * ROOM.border) / (f.h - 2 * ROOM.border), PORTRAIT);
  });

  it('hangs a group at one height, centred, with the same gap and no overlap', () => {
    const frames = hang([SLIM, PORTRAIT, WIDE], 29);
    for (const f of frames) {
      near(f.h, frames[0].h);
      near(f.y, frames[0].y);
    }
    frames.slice(1).forEach((f, i) => {
      const before = frames[i];
      near(f.x - f.w / 2 - (before.x + before.w / 2), ROOM.gap);
    });
    const left = frames[0].x - frames[0].w / 2;
    const right = frames[2].x + frames[2].w / 2;
    near(left, -right);
  });

  it('never hangs wider than the sofa, and never touches it', () => {
    for (const ratios of [[WIDE], [WIDE, WIDE], [WIDE, WIDE, WIDE], [SLIM, SLIM, SLIM]]) {
      for (const tall of [29, 35, 43, 66]) {
        const frames = hang(ratios, tall);
        const last = frames.at(-1)!;
        assert.ok(last.x + last.w / 2 <= ROOM.widest / 2 + 0.01);
        for (const f of frames) assert.ok(f.y - f.h / 2 >= ROOM.sofaTop + ROOM.clear - 0.01);
      }
    }
  });
});

describe('waysToHang', () => {
  it('offers only what there are photographs for', () => {
    const keys = (n: number) => waysToHang(Array(n).fill(SLIM)).map((way) => way.key);
    assert.deepEqual(keys(0), []);
    assert.deepEqual(keys(1), ['one']);
    assert.deepEqual(keys(2), ['one', 'pair']);
    assert.deepEqual(keys(3), ['one', 'pair', 'row']);
    assert.deepEqual(keys(4), ['one', 'pair', 'row']);
  });
  it('gives one large more wall than each of a pair, and a pair more than a row', () => {
    const [one, pair, row] = waysToHang([PORTRAIT, PORTRAIT, PORTRAIT]).map((w) => w.frames[0].h);
    assert.ok(one > pair && pair > row);
  });
});

describe('sizesToHang', () => {
  it('is nothing until there are sizes with both numbers', () => {
    assert.deepEqual(sizesToHang([]), []);
    assert.deepEqual(sizesToHang(null), []);
    assert.deepEqual(sizesToHang([{ name: 'By name only' }, { name: 'Half', width: 8 }]), []);
  });
  it('draws each at its true size, mat and frame around it', () => {
    const [small, large] = sizesToHang([
      { name: 'Small', width: 8, height: 10 },
      { name: 'Large', width: 24, height: 36 },
    ]);
    near(small.frames[0].w, 8 + 2 * ROOM.border);
    near(large.frames[0].h, 36 + 2 * ROOM.border);
    assert.deepEqual([small.label, large.label], ['Small', 'Large']);
  });
  it('turns a size with a photograph that lies on its side', () => {
    const [f] = sizesToHang([{ name: 'Large', width: 24, height: 36 }], WIDE)[0].frames;
    assert.ok(f.w > f.h);
  });
  it('lifts a tall one clear of the sofa and makes the wall high enough', () => {
    const ways = sizesToHang([{ name: 'Huge', width: 40, height: 60 }]);
    const [f] = ways[0].frames;
    near(f.y - f.h / 2, ROOM.sofaTop + ROOM.clear);
    near(wallTop(ways), f.y + f.h / 2 + ROOM.above);
  });
});

describe('hangRules', () => {
  const ways = waysToHang([SLIM, SLIM, SLIM]);
  const css = hangRules('wall-art', ways, ways[1], 3).split('\n');
  it('starts with one way, then has a rule for every photograph in every way', () => {
    assert.equal(css.length, 3 + 9);
    assert.match(css[0], /^#wall-art \.sx-frame:nth-of-type\(1\) \{ --x: -/);
    assert.match(css[2], /^#wall-art \.sx-frame:nth-of-type\(3\) .*opacity: 0; visibility: hidden/);
  });
  it('hides the ones a way does not hang', () => {
    const rule = (way: string, n: number) =>
      css.find((line) =>
        line.startsWith(`#wall-art:has([value="${way}"]:checked) .sx-frame:nth-of-type(${n})`),
      ) ?? '';
    assert.match(rule('one', 1), /--x: 0; /);
    assert.match(rule('one', 2), /visibility: hidden/);
    assert.match(rule('row', 3), /visibility: visible/);
  });
  it('keeps a hidden one behind the last that hangs, so it slides out from there', () => {
    const placed = (n: number) =>
      css[n - 1].match(/--x: [^;]+; --y: [^;]+; --w: [^;]+; --h: [^;]+/)?.[0];
    assert.ok(placed(2));
    assert.equal(placed(3), placed(2));
  });
  it('never carries words from the Studio', () => {
    const typed = sizesToHang([{ name: '</style><script>', width: 8, height: 10 }]);
    assert.doesNotMatch(hangRules('wall-art', typed, typed[0], 1), /script/);
  });
  it('rounds to a hundredth of an inch', () => {
    assert.match(css.join(''), /--x: -?\d+(\.\d{1,2})?; --y: \d+(\.\d{1,2})?;/);
    assert.doesNotMatch(css.join(''), /\d\.\d{3}/);
  });
});
