// scaffold-file: sessions
// Site-specific: the Sessions page in direction E (2026-12-02, and 2027-01-02 for the sessions
// side by side; DESIGN.md "Sessions page"), driven on /styleguide/sessions/, which renders the
// blocks through the real SectionRenderer in fixed sample data (src/lib/sessions-fixture.ts, the
// order scripts/finish-sessions.mjs gives the page):
//   - one h1 (the opening line) with its turn ("a story") as the pen-script tail, no italic,
//     under two photos side by side;
//   - the sessions: one sage band, each session named by its heading, each with a rose "book"
//     pill to the contact page; the creative one's tiers are numbered lines with the same rows,
//     one "Most chosen";
//   - what is unfinished is not there (src/lib/public-words.ts): a price with no figure, a step
//     and an offer switched off, a paper, a teammate and an answer still to come;
//   - at 1280 the sessions stand in one row with their names, pills and lists on shared lines;
//     at 375 they follow one another, each photograph first;
//   - her photographs hang on a drawn wall: a pair first, then one large, a row, or one at a
//     confirmed size's true scale, picked with plain radio buttons (no JavaScript needed);
//   - the questions are native <details> in two stacks, so one that opens moves only its own,
//     and they open without JS;
//   - the close is one rose pill, the page's [data-final-cta], beside its photograph at 1280;
//   - nothing scrolls sideways at 320px.
// The live page (/sessions/, from the snapshot) is checked for the same shape at the end.
import { test, expect, type Locator, type Page } from './fixtures';

const PATH = '/styleguide/sessions/';
const ROSE = 'rgb(168, 67, 79)';

async function open(page: Page, path = PATH) {
  await page.addInitScript(() => {
    try {
      localStorage.setItem('es-first-visit-seen', '1');
    } catch {
      /* storage blocked: the loader skips itself anyway */
    }
  });
  await page.goto(path, { waitUntil: 'load' });
}

test('one h1 under a photo pair, the turn in the pen script', async ({ page }) => {
  await open(page);
  const h1 = page.locator('h1');
  await expect(h1).toHaveCount(1);
  await expect(h1).toHaveText('Every sitting begins with a story.');
  await expect(h1.locator('.e-pen')).toHaveText('a story.');
  await expect(h1.locator('em, i')).toHaveCount(0);
  await expect(h1).toHaveCSS('font-style', 'normal');
  await expect(page.locator('.sx-open .e-open__pair > img')).toHaveCount(2);
});

test('the sessions: one sage band, tiers on the same rows, one most chosen', async ({ page }) => {
  await open(page);
  await expect(page.locator('.sx-offers')).toHaveCSS('background-color', 'rgb(223, 231, 223)');
  const offers = page.locator('.sx-offers section.sx-offer');
  await expect(offers).toHaveCount(3);
  for (const offer of await offers.all()) {
    const id = await offer.getAttribute('aria-labelledby');
    await expect(offer.locator(`h3#${id}`)).toHaveCount(1);
    const pill = offer.locator('.fam-pill');
    // Each ask opens the request on its kind with the session named (src/lib/booking-link.ts).
    await expect(pill).toHaveAttribute(
      'href',
      /^\/contact\/\?topic=(family|portrait|creative)&about=.+/,
    );
    await expect(pill).toHaveCSS('background-color', ROSE);
  }
  // A price line only where one is typed: never a stand-in, never a made-up figure.
  await expect(offers.nth(0).locator('.sx-offer__from')).toContainText('your price');
  await expect(offers.nth(1).locator('.sx-offer__from')).toHaveCount(0);
  await expect(offers.nth(2).locator('.sx-offer__from')).toHaveCount(0);
  const tiers = page.locator('.sx-tiers > li');
  await expect(tiers).toHaveCount(3);
  for (const tier of await tiers.all()) {
    await expect(tier.locator('.sx-tier__rows dt')).toHaveText([
      'Looks',
      'Time',
      'Retouched images',
      'Turnaround',
      'Usage',
    ]);
  }
  await expect(page.locator('.sx-tiers .e-lines__mark')).toHaveText(['Most chosen']);
  // Each ask names its offer for a screen reader.
  await expect(page.getByRole('link', { name: /:\s*Creative$/ })).toHaveAttribute(
    'href',
    /^\/contact\/\?topic=creative&about=/,
  );
  expect(await page.locator('main').innerText()).not.toMatch(/\$\s?\d/);
});

test('a creative session leads to the stories and to the decades', async ({ page }) => {
  await open(page);
  const creative = page.locator('#creative');
  await expect(creative.getByRole('link', { name: 'See the stories' })).toHaveAttribute(
    'href',
    '/stories/',
  );
  await expect(creative.getByRole('link', { name: 'Browse by decade' })).toHaveAttribute(
    'href',
    '/archive/',
  );
  await expect(page.locator('#families .sx-offer__see')).toHaveCount(0);
});

test('who it is for and what it costs come before how it goes', async ({ page }) => {
  for (const path of [PATH, '/sessions/']) {
    await open(page, path);
    const tops = await page.evaluate(() =>
      ['.sx-offers', '.sx-note', '.sx-exp', '#wall-art', '.sx-faq', '.sx-close'].map((part) =>
        Math.round(document.querySelector(part)?.getBoundingClientRect().top ?? -1),
      ),
    );
    expect(tops.every((top) => top > 0)).toBe(true);
    expect(tops).toEqual([...tops].sort((a, b) => a - b));
  }
});

test('a visitor never sees what is unfinished', async ({ page }) => {
  await open(page);
  const main = page.locator('main');
  for (const gone of [
    'Hair and makeup',
    'Not offered yet',
    'Stylist name',
    'How long until I see',
  ]) {
    await expect(main).not.toContainText(gone);
  }
  await expect(main).not.toContainText(/placeholder|\[price\]/i);
  await expect(page.locator('.sx-heir__detail dt')).toHaveText(['Frame', 'Finish', 'Size']);
  await expect(page.locator('.gap')).toHaveCount(0);
});

test.describe('the drawn wall', () => {
  const wall = (page: Page) => page.locator('#wall-art');
  const frames = (page: Page) => wall(page).locator('.sx-frame:visible');
  const width = (page: Page) =>
    frames(page)
      .first()
      .evaluate((frame) => Math.round(frame.getBoundingClientRect().width));

  test('a pair hangs first, and the buttons hang one or three', async ({ page }) => {
    await open(page);
    await expect(wall(page).getByRole('radio', { name: 'A pair' })).toBeChecked();
    await expect(frames(page)).toHaveCount(2);
    await wall(page).getByRole('radio', { name: 'One large' }).click();
    await expect(frames(page)).toHaveCount(1);
    // The arrow keys walk through them, as in any group of radio buttons.
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('ArrowRight');
    await expect(wall(page).getByRole('radio', { name: 'A row' })).toBeChecked();
    await expect(frames(page)).toHaveCount(3);
  });

  test('a size she sells hangs at its true scale', async ({ page }) => {
    await open(page);
    await wall(page).getByRole('radio', { name: 'Mini' }).click();
    await expect(frames(page)).toHaveCount(1);
    await expect.poll(() => width(page)).toBeGreaterThan(40);
    await page.waitForTimeout(900); // the frames take 0.7s to settle
    const mini = await width(page);
    await wall(page).getByRole('radio', { name: 'Statement' }).click();
    await page.waitForTimeout(900);
    // 8 and 40 inches of photograph, each with 3 inches of mat and frame on both sides.
    expect((await width(page)) / mini).toBeCloseTo(46 / 14, 1);
  });
});

test('the close is the one rose ask', async ({ page }) => {
  await open(page);
  const close = page.locator('[data-final-cta]');
  await expect(close).toHaveCount(1);
  await expect(close.locator('.fam-pill')).toHaveCount(1);
  await expect(close.locator('.fam-pill')).toHaveCSS('background-color', ROSE);
});

test.describe('wide screen', () => {
  test.use({ viewport: { width: 1280, height: 800 } });

  test('the sessions stand in one row, like beside like', async ({ page }) => {
    await open(page);
    // A longer line in one of them pushes the other two down with it.
    await page
      .locator('.sx-offer__line p')
      .first()
      .evaluate((line) => (line.textContent = 'A line that runs on. '.repeat(14)));
    for (const part of ['.sx-offer__pic', '.sx-offer__name', '.sx-offer__line', '.fam-pill']) {
      const tops = await page
        .locator(`section.sx-offer ${part}`)
        .evaluateAll((els) => els.map((el) => Math.round(el.getBoundingClientRect().top)));
      expect(new Set(tops).size, `${part} on one line`).toBe(1);
    }
  });

  test('the title and its line are on the first screen', async ({ page }) => {
    await open(page);
    const line = (await page.locator('.e-open__line').boundingBox())!;
    expect(line.y + line.height).toBeLessThanOrEqual(800);
  });

  test('a question that opens moves only its own stack', async ({ page }) => {
    await open(page);
    const stacks = page.locator('.sx-faq .e-qa');
    await expect(stacks).toHaveCount(1); // three answered questions: one stack is enough
    await open(page, '/sessions/');
    await expect(stacks).toHaveCount(2);
    // From the top of the page: the click may scroll it.
    const top = (row: Locator) =>
      row.evaluate((el) => Math.round(el.getBoundingClientRect().top + scrollY));
    const own = stacks.first().locator('summary').last();
    const other = stacks.last().locator('summary').last();
    const before = [await top(own), await top(other)];
    await stacks.first().locator('summary').first().click();
    await expect(stacks.first().locator('details').first()).toHaveAttribute('open', '');
    expect(await top(own)).toBeGreaterThan(before[0]);
    expect(await top(other)).toBe(before[1]);
  });

  test('the close stands beside its photograph', async ({ page }) => {
    await open(page);
    const pill = (await page.locator('.sx-close .fam-pill').boundingBox())!;
    const photo = (await page.locator('.sx-close__pic').boundingBox())!;
    expect(photo.x).toBeGreaterThan(pill.x + pill.width);
    expect(pill.y).toBeGreaterThan(photo.y);
    expect(pill.y + pill.height).toBeLessThan(photo.y + photo.height);
  });

  test('the pills answer hover and focus', async ({ page }) => {
    await open(page);
    const pill = page.locator('section.sx-offer .fam-pill').first();
    await pill.scrollIntoViewIfNeeded();
    const rest = await pill.evaluate((el) => getComputedStyle(el).backgroundColor);
    await pill.hover();
    await expect
      .poll(() => pill.evaluate((el) => getComputedStyle(el).backgroundColor))
      .not.toBe(rest);
    await pill.focus();
    await expect(pill).toBeFocused();
    expect(await pill.evaluate((el) => getComputedStyle(el).outlineStyle)).not.toBe('none');
  });
});

test.describe('phone', () => {
  test.use({ viewport: { width: 375, height: 812 } });

  test('the sessions follow one another, each photograph first', async ({ page }) => {
    await open(page);
    let end = 0;
    for (const offer of await page.locator('section.sx-offer').all()) {
      const photo = (await offer.locator('.sx-offer__pic').boundingBox())!;
      const name = (await offer.locator('.sx-offer__name').boundingBox())!;
      expect(photo.y).toBeGreaterThan(end);
      expect(name.y).toBeGreaterThanOrEqual(photo.y + photo.height);
      const whole = (await offer.boundingBox())!;
      end = whole.y + whole.height;
    }
  });

  test('the close asks without its photograph', async ({ page }) => {
    await open(page);
    await expect(page.locator('.sx-close .fam-pill')).toBeVisible();
    await expect(page.locator('.sx-close__pic')).toBeHidden();
  });
});

test.describe('JavaScript off', () => {
  test.use({ javaScriptEnabled: false, viewport: { width: 1280, height: 800 } });

  test('the steps are a plain list and the questions still open', async ({ page }) => {
    await page.goto(PATH, { waitUntil: 'load' });
    await expect(page.locator('.sx-exp .e-lines > li')).toHaveCount(5);
    const first = page.locator('.e-qa details').first();
    await expect(first).not.toHaveAttribute('open', '');
    await first.locator('summary').click();
    await expect(first).toHaveAttribute('open', '');
    await expect(first.locator('.e-qa__answer')).toBeVisible();
  });

  test('the photographs still hang, and still move', async ({ page }) => {
    await page.goto(PATH, { waitUntil: 'load' });
    const wall = page.locator('#wall-art');
    await expect(wall.locator('.sx-frame:visible')).toHaveCount(2);
    await wall.getByRole('radio', { name: 'A row' }).click();
    await expect(wall.locator('.sx-frame:visible')).toHaveCount(3);
  });
});

test.describe('narrow screens', () => {
  test.use({ viewport: { width: 320, height: 640 } });

  test('nothing scrolls sideways at 320px', async ({ page }) => {
    await open(page);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });

  test('a row of three hangs inside the screen', async ({ page }) => {
    await open(page);
    const wall = page.locator('#wall-art');
    await wall.getByRole('radio', { name: 'A row' }).click();
    await page.waitForTimeout(900);
    for (const frame of await wall.locator('.sx-frame:visible').all()) {
      const box = (await frame.boundingBox())!;
      expect(box.x).toBeGreaterThanOrEqual(8);
      expect(box.x + box.width).toBeLessThanOrEqual(312);
    }
  });
});

test('the live Sessions page has the same shape, with no starter bands', async ({ page }) => {
  await open(page, '/sessions/');
  await expect(page.locator('h1')).toHaveCount(1);
  expect(await page.locator('section.sx-offer').count()).toBeGreaterThan(0);
  await expect(page.locator('[data-final-cta] .fam-pill')).toHaveCount(1);
  // The starter's hero, steps rail and closing band are gone (and their bg-primary rules).
  await expect(page.locator('main .bg-primary')).toHaveCount(0);
  await expect(page.locator('main .jewel')).toHaveCount(0);
  // Three ways to hang her photographs, and not one size: she has not given any yet.
  await expect(page.locator('#wall-art').getByRole('radio')).toHaveCount(3);
  await expect(page.locator('#wall-art .sx-sizes')).toHaveCount(0);
});
