// Site-specific: nobody outside reads unfinished words (2027-01-01, src/lib/public-words.ts).
//
// The site once printed "Placeholder:", "from $[price]" and "Client name" to visitors. Every
// page a parent reads is swept here for the same stand-ins the code knows (PLACEHOLDER_TEXT in
// src/lib/page-meta.ts), and for the two that can only be seen once drawn: the preview's gap
// notes, and the old "To confirm" label.
//
// Stories, Archive, Press and the "As seen in" line are left out on purpose: CI builds from the
// committed snapshot, whose stories and magazines ARE placeholders and say so.
import { test, expect } from './fixtures';
import { PLACEHOLDER_TEXT } from '../src/lib/page-meta';

const PAGES = [
  '/',
  '/sessions/',
  '/about/',
  '/contact/',
  '/guide/',
  '/guide/read/',
  '/privacy/',
] as const;

for (const path of PAGES) {
  test(`${path} says nothing unfinished`, async ({ page }) => {
    await page.goto(path, { waitUntil: 'load' });
    await expect(page.locator('[data-gap]')).toHaveCount(0);
    const lines = await page.locator('main').evaluate((main) => {
      const copy = main.cloneNode(true) as HTMLElement;
      copy
        .querySelectorAll('script, style, template, noscript, [class*="press"]')
        .forEach((el) => el.remove());
      const out: string[] = [];
      const walk = document.createTreeWalker(copy, NodeFilter.SHOW_TEXT);
      while (walk.nextNode()) {
        const text = walk.currentNode.textContent?.trim();
        if (text) out.push(text);
      }
      return out;
    });
    expect(lines.length).toBeGreaterThan(5);
    const unfinished = lines.filter((l) => PLACEHOLDER_TEXT.test(l) || /^to confirm\b/i.test(l));
    expect(unfinished).toEqual([]);
  });
}
