import { test } from 'node:test';
import assert from 'node:assert/strict';
import { firstName } from './first-name.ts';

test('the first word, clean and short', () => {
  const pairs: [unknown, string][] = [
    ['Megan Smith', 'Megan'],
    ['  Megan  ', 'Megan'],
    ['Smith, Jane', 'Smith'],
    ['Mary-Kate O’Neil', 'Mary-Kate'],
    ['<b>Dana</b>', 'b'],
    ['Dana\r\nBcc: someone', 'Dana'],
    ['x'.repeat(60), 'x'.repeat(40)],
    ['', ''],
    [undefined, ''],
    [7, ''],
  ];
  for (const [typed, want] of pairs) assert.equal(firstName(typed), want);
});
