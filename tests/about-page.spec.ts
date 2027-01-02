// Site-specific: the About page in direction E (2026-12-02, PR B of the inner-page rebuild;
// DESIGN.md "Inner pages rebuilt in E's idiom"): the photo-pair opener signed with her name, the
// story on the shared split, the approach in the page's one sage panel beside the process photos,
// the one-line "As seen in", one kind quote and the signed close.
//   - it reads finished with JavaScript off: one h1, no italic, two photos side by side, the
//     approach as numbered lines, the process photos in the stream, one quote;
//   - at 1280 by 800 the whole opening is on the first screen: her name under the left
//     photograph, what she does under the right one; on a phone they stack;
//   - the page has one sage panel: the cadence deals no jewel band when the Approach draws it;
//   - the panel holds still at 1280 and stacks above its photos at 375;
//   - nothing scrolls sideways at 320px.
// CI builds from the committed snapshot (the live About blocks); every check holds for the
// placeholder data too.
import { test, expect, type Page } from './fixtures';

const SAGE = 'rgb(223, 231, 223)';

async function open(page: Page) {
  await page.addInitScript(() => {
    try {
      localStorage.setItem('es-first-visit-seen', '1');
    } catch {
      /* storage blocked: the loader skips itself anyway */
    }
  });
  await page.goto('/about/', { waitUntil: 'load' });
}

test.describe('JavaScript off', () => {
  test.use({ javaScriptEnabled: false, viewport: { width: 1280, height: 800 } });

  test('the page reads finished, in E', async ({ page }) => {
    await open(page);
    const h1 = page.locator('h1');
    await expect(h1).toHaveCount(1);
    await expect(h1).toBeVisible();
    await expect(h1).toHaveCSS('font-style', 'normal');
    await expect(h1.locator('em, i')).toHaveCount(0);
    // The opener: two photos side by side, the words under them.
    const pair = page.locator('.e-open__pair > img');
    await expect(pair).toHaveCount(2);
    const [a, b] = await pair.evaluateAll((els) =>
      els.map((el) => el.getBoundingClientRect().toJSON() as DOMRect),
    );
    expect(Math.abs(a.top - b.top)).toBeLessThan(1);
    expect(b.left).toBeGreaterThan(a.right - 1);
    const words = await page.locator('.e-open__words').boundingBox();
    expect(words!.y).toBeGreaterThanOrEqual(a.bottom - 1);
    // The story on the shared split.
    await expect(page.locator('.about-story .split')).toHaveCount(1);
    // The approach: numbered lines in the sage panel, the process photos beside it.
    const panel = page.locator('.about-approach .e-ps__panel');
    await expect(panel).toHaveCount(1);
    expect(await panel.locator('.e-lines > li').count()).toBeGreaterThan(0);
    expect(await page.locator('.about-approach .e-ps__stream figure').count()).toBeGreaterThan(0);
    await expect(page.locator('.about-process')).toHaveCount(0);
    // The one-line press contents, one quote and the booking link.
    await expect(page.locator('.press-contents')).toHaveCount(0);
    // A quote only when a client has said yes to it (src/lib/kind-words.ts): none so far.
    await expect(page.locator('.kq blockquote')).toHaveCount(0);
    await expect(page.locator('.signed-close a')).toHaveAttribute('href', /\/$/);
  });

  test('one sage panel', async ({ page }) => {
    await open(page);
    await expect(page.locator('main .jewel')).toHaveCount(0);
    const sage = await page
      .locator('main section')
      .evaluateAll(
        (els, sage) => els.filter((el) => getComputedStyle(el).backgroundColor === sage).length,
        SAGE,
      );
    expect(sage).toBe(1);
  });
});

/** Her name and the line beside it, with the edge where the second photograph starts. */
async function signature(page: Page) {
  const words = page.locator('.e-open__words--signed');
  const name = await words.locator('.e-open__pen').boundingBox();
  const line = await words.locator('.e-open__line').boundingBox();
  const second = await page.locator('.e-open__pair > *').nth(1).boundingBox();
  return { name: name!, line: line!, second: second! };
}

test.describe('wide screen', () => {
  test.use({ viewport: { width: 1280, height: 800 } });

  test('the whole opening is on the first screen', async ({ page }) => {
    await open(page);
    const { name, line, second } = await signature(page);
    expect(name.x).toBeLessThan(second.x);
    expect(Math.abs(line.x - second.x)).toBeLessThan(2);
    expect(line.y).toBeLessThan(name.y + name.height);
    expect(line.y + line.height).toBeLessThanOrEqual(800);
    // The heading is her sentence; her name signs it, and is not read as part of it.
    await expect(page.locator('h1 .e-open__pen')).toHaveCount(0);
  });

  test('the sage panel holds still beside the photos', async ({ page }) => {
    await open(page);
    const panel = page.locator('.about-approach .e-ps__panel');
    await expect(panel).toHaveCSS('position', 'sticky');
    const p = await panel.boundingBox();
    const s = await page.locator('.about-approach .e-ps__stream').boundingBox();
    expect(s!.x).toBeGreaterThan(p!.x + p!.width - 1);
  });
});

test.describe('phone', () => {
  test.use({ viewport: { width: 375, height: 812 } });

  test('her name, then what she does, on one left edge', async ({ page }) => {
    await open(page);
    const { name, line } = await signature(page);
    expect(line.y).toBeGreaterThanOrEqual(name.y + name.height - 1);
    expect(Math.abs(line.x - name.x)).toBeLessThan(1);
  });

  test('the sage panel stacks above its photos', async ({ page }) => {
    await open(page);
    const panel = page.locator('.about-approach .e-ps__panel');
    await expect(panel).toHaveCSS('position', 'static');
    const p = await panel.boundingBox();
    const s = await page.locator('.about-approach .e-ps__stream').boundingBox();
    expect(s!.y).toBeGreaterThan(p!.y + p!.height - 1);
  });
});

async function sideways(page: Page) {
  return page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
}

test.describe('320px', () => {
  test.use({ viewport: { width: 320, height: 640 } });

  test('nothing scrolls sideways', async ({ page }) => {
    await open(page);
    expect(await sideways(page)).toBeLessThanOrEqual(0);
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    expect(await sideways(page)).toBeLessThanOrEqual(0);
  });
});
