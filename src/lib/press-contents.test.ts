// scaffold-file: press
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { contentsEntries, printedRows } from './press-contents.ts';
import type { Publication } from './pressQueries.ts';

const pub = (magazine: string, date: string | null, issue?: string): Publication => ({
  _id: `${magazine}-${date}`,
  magazine,
  date,
  issue,
});

describe('contentsEntries', () => {
  it('lists each magazine once, newest feature first', () => {
    const rows = contentsEntries([
      pub('BleachFilm', '2025-07-19', 'Pink'),
      pub('PhotoVogue', '2024-08-05'),
      pub('PhotoVogue', '2023-09-12', 'Plastic'),
      pub('Elysium', '2023-09-13'),
    ]);
    assert.deepEqual(
      rows.map((r) => [r.magazine, r.count, r.latest.date]),
      [
        ['BleachFilm', 1, '2025-07-19'],
        ['PhotoVogue', 2, '2024-08-05'],
        ['Elysium', 1, '2023-09-13'],
      ],
    );
  });
  it('links to that year on the press page, undated last', () => {
    const [dated, undated] = contentsEntries([pub('A', '2023-01-01'), pub('B', null)]);
    assert.equal(dated.href, '/press/#press-2023');
    assert.equal(undated.href, '/press/#press-undated');
  });
  it('skips a feature with no magazine name', () => {
    assert.equal(contentsEntries([pub('  ', '2023-01-01')]).length, 0);
  });
});

describe('printedRows', () => {
  // The eight on the site on 2027-01-02: seven upright pages and one open spread.
  const pages = [0.72, 0.75, 0.74, 1.54, 0.8, 0.66, 0.67, 0.87];
  const rowsOf = (spans: { of: number }[]) => {
    const rows: number[] = [];
    for (let i = 0; i < spans.length; i += spans[i].of) rows.push(spans[i].of);
    return rows;
  };

  it('splits them evenly, and on a narrow screen gives the open spread its own row', () => {
    assert.deepEqual(rowsOf(printedRows(pages, 2.2)), [3, 2, 3]);
    assert.deepEqual(rowsOf(printedRows(pages, 1.5)), [3, 1, 2, 2]);
  });

  it('fills every row edge to edge, so its pages stand at one height', () => {
    const spans = printedRows(pages, 2.2);
    for (let i = 0; i < spans.length; i += spans[i].of) {
      const row = spans.slice(i, i + spans[i].of);
      assert.ok(Math.abs(row.reduce((a, s) => a + s.share, 0) - 1) < 1e-9);
      const heights = row.map((s, k) => s.share / pages[i + k]);
      assert.ok(Math.max(...heights) - Math.min(...heights) < 1e-9);
    }
  });

  it('never blows one page up to the full width', () => {
    assert.deepEqual(printedRows([0.75], 2.25), [{ share: 0.75 / 2.25, of: 1 }]);
    assert.deepEqual(rowsOf(printedRows([...pages, 0.75], 2.2)), [3, 2, 4]);
  });

  it('gives an empty list no rows', () => assert.deepEqual(printedRows([], 2.2), []));
});
