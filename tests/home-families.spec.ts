// Site-specific: the families-first home, direction E "Side by Side" (2026-12-02; DESIGN.md,
// src/components/home/). It replaced the Cinema home and its spec (cover-cinema.spec.ts).
//   - one h1, always shown; the first pair of photos is visible and eager;
//   - the pager picks a pair for both halves and marks it aria-current; Pause shows only with motion;
//   - reduced motion and JavaScript off show the first pair at rest;
//   - the sage panel is sticky beside the session at 1280 and static above it at 375;
//   - with no mini dates the block is one line and a quiet button; with dates, each tile names
//     its status (on /styleguide/sections/);
//   - nothing scrolls sideways at 320px.
// CI renders DEFAULT_HOME_SECTIONS from the committed snapshot (no homePage there), so these
// read the stand-in photos and the drafted copy, never anything Erin types.
import { test, expect } from '@playwright/test';

test('one h1, shown, and the first pair is visible and eager', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('h1')).toBeVisible();
  for (const side of ['left', 'right']) {
    const first = page.locator(`[data-ph-half="${side}"] [data-ph-slide="0"]`);
    await expect(first).toHaveAttribute('data-on', '');
    await expect(first.locator('img')).toHaveAttribute('loading', 'eager');
  }
  // The tall words are decoration; the h1 carries the meaning.
  await expect(page.locator('[data-ph-words]')).toHaveAttribute('aria-hidden', 'true');
});

test('the pager moves both halves; Pause hides when nothing moves', async ({ page }) => {
  await page.goto('/');
  const pager = page.locator('[data-ph-pager]');
  await expect(pager).toBeVisible();
  await pager.locator('[data-ph-go="2"]').click();
  await expect(pager.locator('[data-ph-go="2"]')).toHaveAttribute('aria-current', 'true');
  await expect(pager.locator('[data-ph-go="0"]')).toHaveAttribute('aria-current', 'false');
  // Automated browsers run without the motion, so both halves change at once.
  for (const side of ['left', 'right']) {
    await expect(page.locator(`[data-ph-half="${side}"] [data-ph-slide="2"]`)).toHaveAttribute(
      'data-on',
      '',
    );
  }
  // With nothing moving (automation, reduced motion) there is nothing to pause, so the button
  // is hidden; with motion it toggles aria-pressed and reads Play (PairedHero.astro).
  await expect(pager.locator('[data-ph-pause]')).toBeHidden();
});

test.describe('reduced motion', () => {
  test.use({ reducedMotion: 'reduce' });
  test('the first pair and the words are at rest', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('[data-ph-half="left"] [data-ph-slide="0"]')).toBeVisible();
    await expect(page.locator('.ph__line')).toBeVisible();
  });
});

test.describe('JavaScript off', () => {
  test.use({ javaScriptEnabled: false });
  test('the first pair shows and the pager stays hidden', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('[data-ph-half="left"] [data-ph-slide="0"] img')).toBeVisible();
    await expect(page.locator('[data-ph-pager]')).toBeHidden();
  });
});

test('each session row opens its own part of the Sessions page', async ({ page }) => {
  await page.goto('/');
  const hrefs = await page
    .locator('a.work__session')
    .evaluateAll((rows) => rows.map((a) => a.getAttribute('href') ?? ''));
  expect(hrefs.length).toBeGreaterThan(0);
  await page.goto('/sessions/');
  for (const href of hrefs) {
    expect(href).toMatch(/^\/sessions\/#[a-z-]+$/);
    const session = page.locator(href.slice('/sessions/'.length));
    await expect(session).toHaveCount(1);
    // What it is, and the way to book it, are both there.
    await expect(session.getByRole('heading', { level: 3 })).toBeVisible();
    await expect(session.locator('a.fam-pill')).toHaveAttribute('href', /^\/contact\/\?topic=/);
  }
});

test('the sage panel is sticky at 1280 and static at 375', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/');
  const panel = page.locator('.work__panel');
  await expect(panel).toHaveCSS('position', 'sticky');
  await page.setViewportSize({ width: 375, height: 812 });
  await expect(panel).toHaveCSS('position', 'static');
});

test('with no mini dates: one line and a button that asks for the next', async ({ page }) => {
  await page.goto('/');
  const minis = page.locator('#minis');
  await expect(minis.locator('.minis__tile')).toHaveCount(0);
  await expect(minis.getByRole('heading', { level: 2 })).toBeVisible();
  const ask = minis.getByRole('link', { name: 'Ask about the next dates' });
  await expect(ask).toHaveAttribute('href', /^\/contact\/\?topic=family&about=Mini/);
  // Not a booking yet, so not rose (DESIGN.md: rose is for booking only).
  await expect(ask).not.toHaveCSS('background-color', 'rgb(168, 67, 79)');
});

test('each mini tile is one link with one status chip', async ({ page }) => {
  await page.goto('/styleguide/sections/');
  const tags = page.locator('.minis__tag');
  await expect(tags).toHaveText(['Fully booked', 'Spots open', 'Waitlist']);
  const links = page.locator('a.minis__link');
  await expect(links).toHaveCount(3);
  for (let i = 0; i < 3; i++) {
    const link = links.nth(i);
    await expect(link).toHaveAttribute('href', /^\/contact\/\?topic=(family|portrait|creative)/);
    await expect(link.locator('a')).toHaveCount(0);
    const box = await link.boundingBox();
    expect(box!.height).toBeGreaterThanOrEqual(44);
  }
});

test('nothing scrolls sideways at 320px', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto('/');
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBeLessThanOrEqual(0);
});
