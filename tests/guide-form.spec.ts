import { expect, test } from '@playwright/test';

/**
 * The sitting guide's own form (GuideCapture.astro, guide-capture.ts on the shared capture.ts).
 * It promises one thing: the guide, right away. So both ways it can end must lead to it.
 */
test('the guide form answers with the guide, and claims an email only when one went out', async ({
  page,
}) => {
  const posted: Record<string, unknown>[] = [];
  await page.route('**/api/guide/', async (route) => {
    posted.push(route.request().postDataJSON());
    await route.fulfill({ json: { ok: true, emailed: false } });
  });
  await page.goto('/guide/');
  const capture = page.locator('[data-guide-capture]').first();
  const send = capture.locator('[data-gc-send]');
  await send.click();
  await expect(capture.getByText('Please give me your email.')).toBeVisible();
  expect(posted).toHaveLength(0);

  await capture.getByLabel('Your email').fill('dana@example.com');
  await send.click();
  const read = capture.getByRole('link', { name: 'Read the sitting guide now' });
  await expect(read).toBeVisible();
  await expect(read).toHaveAttribute('href', '/guide/read/');
  await expect(capture.getByText('A copy is on its way')).toBeHidden();
  await expect(send).toBeHidden();
  expect(posted[0]).toMatchObject({ email: 'dana@example.com' });
});

test('when the guide form cannot send, the guide is still one tap away', async ({ page }) => {
  await page.route('**/api/guide/', (route) => route.abort());
  await page.goto('/guide/');
  const capture = page.locator('[data-guide-capture]').first();
  const email = capture.getByLabel('Your email');
  await email.fill('dana@example.com');
  await capture.locator('[data-gc-send]').click();
  await expect(capture.getByText('the guide is yours all the same')).toBeVisible();
  await expect(capture.getByRole('link', { name: 'Read it now' })).toHaveAttribute(
    'href',
    '/guide/read/',
  );
  await expect(email).toHaveValue('dana@example.com');
});
