import { expect, test, type Page } from '@playwright/test';

/**
 * The sitting guide itself (/guide/read/, src/pages/guide/read.astro): a small book on the whole
 * width of the page. It was one column down the left half of a computer screen.
 */
const url = '/guide/read/';

const box = (page: Page, selector: string) =>
  page
    .locator(selector)
    .first()
    .evaluate((el) => {
      const r = el.getBoundingClientRect();
      return { left: r.left, right: r.right, top: r.top, bottom: r.bottom };
    });

test('the guide uses the whole width, and a photograph holds still beside its notes', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto(url);
  const title = await box(page, 'h1');
  const contents = await box(page, '.qr-toc');
  const notes = await box(page, '#wear .qr-notes');
  const photo = await box(page, '#wear .qr-ch__photo');
  // One left edge for the words, one right edge for the contents and the pictures.
  expect(Math.abs(notes.left - title.left)).toBeLessThan(2);
  expect(Math.abs(photo.right - contents.right)).toBeLessThan(2);
  expect(photo.left).toBeGreaterThan(notes.right);

  // Scrolled on past where it stood, all of it is still in the window, under the header.
  await page.evaluate((y) => window.scrollTo(0, y), photo.top - 104 + 90);
  await expect.poll(async () => Math.round((await box(page, '#wear .qr-ch__photo')).top)).toBe(104);
  expect((await box(page, '#wear .qr-ch__photo')).bottom).toBeLessThanOrEqual(800);
});

test('each line of the contents opens its part, with the title in view', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto(url);
  const lines = page.getByRole('navigation', { name: 'Chapters' }).getByRole('link');
  expect(await lines.count()).toBe(5);
  for (const line of await lines.all()) {
    await line.click();
    const part = (await line.getAttribute('href'))!;
    await expect(page).toHaveURL(new RegExp(`${part}$`));
    await expect(page.locator(`${part} h2`)).toBeInViewport();
  }
});

test('the list for the day can be ticked from the keyboard', async ({ page }) => {
  await page.goto(url);
  const first = page.locator('#day').getByRole('checkbox').first();
  await first.focus();
  await page.keyboard.press('Space');
  await expect(first).toBeChecked();
  await expect(page.locator('#day label').first()).toHaveText(/\w/);
});

test('"Print it" opens the print dialog, and paper gets the guide without the ask', async ({
  page,
}) => {
  await page.addInitScript(() => {
    window.print = () => document.documentElement.setAttribute('data-printed', '');
  });
  await page.goto(url);
  await page.getByRole('button', { name: 'Print it' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-printed', '');

  await page.emulateMedia({ media: 'print' });
  await expect(page.getByRole('button', { name: 'Print it' })).toBeHidden();
  await expect(page.locator('.qr-close')).toBeHidden();
  await expect(page.locator('#after .qr-note').last()).toBeVisible();
  await expect(page.locator('#day input').first()).toBeVisible();
});
