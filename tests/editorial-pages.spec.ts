// Site-specific: the editorial pages in direction E's idiom (2026-12-02, PR D of the
// inner-page rebuild; DESIGN.md "Editorial pages", src/styles/magazine.css).
//   - /stories/: covers two side by side at 1280 and 375, each with a title; no view toggle;
//   - a story: an opener pair whose cover shares the /stories/ transition name; the sage panel
//     is sticky beside the photos at 1280 and follows them, static, at 375; its credits are one
//     list that says nothing twice;
//   - /press/: every printed page whole, in rows of one height, with the year anchors; a page
//     says "Read" exactly when it opens something;
//   - /archive/: square photos under pen-script decade labels; the decades at the top of
//     /stories/ lead into it.
// CI reads the committed snapshot (ci/sanity-snapshot.ndjson.gz), so the first story is
// whatever the snapshot holds; nothing here names a story.
import { test, expect, type Page } from '@playwright/test';

const firstStoryHref = async (page: Page) => {
  await page.goto('/stories/');
  const href = await page.locator('.ed-cover__link').first().getAttribute('href');
  expect(href).toMatch(/^\/stories\/[^/]+\/$/);
  return href as string;
};

for (const width of [1280, 375]) {
  test(`/stories/ at ${width}: covers in pairs, titled, no toggle`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/stories/');
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('[data-mag-toggle], [data-view-btn]')).toHaveCount(0);
    const covers = page.locator('.ed-cover');
    expect(await covers.count()).toBeGreaterThan(1);
    const [a, b] = await Promise.all([covers.nth(0).boundingBox(), covers.nth(1).boundingBox()]);
    expect(a && b && Math.abs(a.y - b.y)).toBeLessThan(2); // side by side
    expect(a && b && b.x).toBeGreaterThan((a?.x ?? 0) + (a?.width ?? 0) - 1);
    await expect(covers.first().locator('.ed-cover__title')).not.toBeEmpty();
  });
}

test('a story opens on a pair whose cover shares the /stories/ transition name', async ({
  page,
}) => {
  const href = await firstStoryHref(page);
  const slug = href.split('/')[2];
  const name = await page
    .locator(`.ed-cover__link[href="${href}"] .ed-cover__pic`)
    .evaluate((el) => getComputedStyle(el).viewTransitionName);
  expect(name).toBe(`story-cover-${slug}`);
  await page.goto(href);
  await expect(page.locator('h1')).toHaveCount(1);
  const opener = page.locator('.ed-open__pic').first();
  expect(await opener.evaluate((el) => getComputedStyle(el).viewTransitionName)).toBe(name);
  const pill = page.locator('.ed-panel .fam-pill');
  // The ask names the story it came from (?about=, booking-form.ts prefills the story box).
  await expect(pill).toHaveAttribute('href', /^\/contact\/\?about=.+/);
  // A booking pill: rose with white words (src/lib/booking-href.ts, cta.css).
  await expect(pill).toHaveCSS('background-color', 'rgb(168, 67, 79)');
  await expect(pill).toHaveCSS('color', 'rgb(255, 255, 255)');
});

test('the sage panel is sticky beside the photos at 1280', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  const href = await firstStoryHref(page);
  await page.goto(href);
  const panel = page.locator('.ed-panel');
  const stream = page.locator('.ed-stream');
  test.skip((await stream.count()) === 0, 'the first story has no photos past its opener');
  await expect(panel).toHaveCSS('position', 'sticky');
  const p = await panel.boundingBox();
  const s = await stream.boundingBox();
  expect(p && s && p.x + p.width).toBeLessThanOrEqual((s?.x ?? 0) + 1); // beside, on the left
  // The snapshot's placeholder stories are short, so give the stream room to travel; then
  // scroll into it: the panel holds its place on screen.
  await page.evaluate(() => {
    const el = document.querySelector('.ed-stream') as HTMLElement;
    el.style.minHeight = '3000px';
    window.scrollTo(0, el.offsetTop + 400);
  });
  const top = await panel.evaluate((el) => el.getBoundingClientRect().top);
  const want = await panel.evaluate((el) => parseFloat(getComputedStyle(el).top));
  expect(Math.abs(top - want)).toBeLessThan(2);
});

test('the sage panel follows the photos, static, at 375', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  const href = await firstStoryHref(page);
  await page.goto(href);
  const panel = page.locator('.ed-panel');
  await expect(panel).toHaveCSS('position', 'static');
  const stream = page.locator('.ed-stream');
  if ((await stream.count()) > 0) {
    const p = await panel.boundingBox();
    const s = await stream.boundingBox();
    expect(p?.y).toBeGreaterThan((s?.y ?? 0) + (s?.height ?? 0) - 1);
  }
});

test('the credits are one list: nothing said twice, every link a full target', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto(await firstStoryHref(page));
  await expect(page.locator('.ed-panel__list')).toHaveCount(1);
  const values = await page
    .locator('.ed-panel__list dd')
    .evaluateAll((dds) => dds.map((dd) => dd.textContent?.trim().toLowerCase()));
  expect(values[0]).toBe('erin schmerr');
  const labels = await page.locator('.ed-panel__list dt').allTextContents();
  expect(new Set(labels).size).toBe(labels.length);
  for (const link of await page.locator('.ed-panel__list a').all()) {
    expect((await link.boundingBox())?.height).toBeGreaterThanOrEqual(44);
  }
});

for (const width of [1280, 768, 375]) {
  test(`/press/ at ${width}: every page whole, in rows of one height`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/press/');
    await expect(page.locator('h1')).toContainText('As published in');
    const pages = page.locator('.ed-press__page');
    expect(await pages.count()).toBeGreaterThan(0);
    await expect(pages.first()).toHaveAttribute('id', /^press-(\d{4}|undated)$/);
    const boxes = await pages.evaluateAll((items) =>
      items.map((item) => {
        const frame = item.querySelector('.focus-image') as HTMLElement;
        const img = frame.querySelector('img');
        const { top, width: w, height: h } = frame.getBoundingClientRect();
        // The picture's own shape, from the size it was asked for: nothing may be trimmed.
        const own = img
          ? Number(img.getAttribute('width')) / Number(img.getAttribute('height'))
          : 0;
        return { top: Math.round(top), h, shape: w / h, own, title: item.textContent?.trim() };
      }),
    );
    const rows = new Map<number, number>();
    for (const box of boxes) {
      expect(box.title).not.toBe('');
      if (box.own) expect(Math.abs(box.shape - box.own)).toBeLessThan(0.02);
      expect(Math.abs((rows.get(box.top) ?? box.h) - box.h)).toBeLessThan(1);
      rows.set(box.top, box.h);
    }
    if (width === 375) expect(rows.size).toBe(boxes.length);
  });
}

test('on /press/ a page says "Read" exactly when it opens something', async ({ page }) => {
  await page.goto('/press/');
  const entries = await page
    .locator('.ed-press__page')
    .evaluateAll((items) =>
      items.map((item) => [
        !!item.querySelector('a[href]'),
        /Read the/.test(item.textContent ?? ''),
      ]),
    );
  for (const [opens, says] of entries) expect(says).toBe(opens);
});

test('the decades at the top of /stories/ open their own part of the archive', async ({ page }) => {
  await page.goto('/stories/');
  const doors = page.locator('.ed-door');
  const seen = await doors.evaluateAll((links) =>
    links.map((link) => ({
      href: link.getAttribute('href') ?? '',
      name: link.querySelector('.ed-door__name')?.textContent?.trim() ?? '',
      count: parseInt(link.querySelector('.ed-door__count')?.textContent ?? '', 10),
    })),
  );
  expect(seen.length).toBeGreaterThan(1);
  await doors.last().click();
  await expect(page).toHaveURL(/\/archive\/#archive-\d{4}$/);
  for (const { href, name, count } of seen) {
    const label = page.locator(href.replace('/archive/', ''));
    await expect(label).toHaveText(`the ${name}`);
    await expect(
      page.locator('.ed-decade', { has: label }).locator('.ed-squares__link'),
    ).toHaveCount(count);
  }
  // It landed on the one that was pressed, and the header does not cover it.
  const landed = page.locator(seen[seen.length - 1].href.replace('/archive/', ''));
  await expect(landed).toBeInViewport();
});

test('/archive/ is square photos under pen-script decade labels', async ({ page }) => {
  await page.goto('/archive/');
  const labels = page.locator('.ed-decade__label');
  expect(await labels.count()).toBeGreaterThan(0);
  await expect(labels.first()).toHaveText(/^(the \d{4}s|undated)$/);
  const box = await page.locator('.ed-squares__link').first().boundingBox();
  expect(box && Math.abs(box.width - box.height)).toBeLessThan(2);
});
