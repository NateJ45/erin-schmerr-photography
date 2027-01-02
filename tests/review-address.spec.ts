import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from '@playwright/test';

/**
 * Search engines stay out of the review address, and of no other (public/_headers). Read from the
 * finished build, because two build steps rewrite that file on the way.
 */
test('only the review address tells search engines to stay out', () => {
  const text = readFileSync(join(process.cwd(), 'dist/client/_headers'), 'utf8');
  // A rule is one line at the margin with its headers indented under it.
  const rules = text.split(/\r?\n(?=[^\s#])/);
  const hidden = rules
    .filter((rule) => /^\s+X-Robots-Tag:/im.test(rule))
    .map((rule) => rule.split(/\r?\n/)[0].trim());
  expect(hidden).toEqual(['https://:host.nathanjnixon86.workers.dev/*']);

  // Cloudflare's reading of it: a name in the host is anything but a dot, the star is the rest.
  const reaches = new RegExp(
    `^${hidden[0].replaceAll('.', '\\.').replace(':host', '[^.]+').replace('*', '.*')}$`,
  );
  const review = 'https://erin-schmerr-photography.nathanjnixon86.workers.dev';
  expect(`${review}/`).toMatch(reaches);
  expect(`${review}/sessions/`).toMatch(reaches);
  expect('https://www.example.com/sessions/').not.toMatch(reaches);
});
