import { test, expect } from '@playwright/test';
import { scrollToBottom } from './helpers.js';

test.describe('Performance guards', () => {
  test('images are modern, small and not broken', async ({ page }) => {
    const heavy = [];
    page.on('response', async (r) => {
      const u = new URL(r.url());
      if (u.pathname.startsWith('/images/')) {
        const len = Number(r.headers()['content-length'] || 0);
        if (len > 400_000) heavy.push(`${u.pathname} ${Math.round(len / 1024)} KB`);
      }
    });
    await page.goto('/');
    await scrollToBottom(page);
    // Same autoplaying-video caveat as the smoke test: don't wait on networkidle.
    await page.waitForTimeout(1500);

    expect(heavy, 'images over 400 KB').toEqual([]);
    const broken = await page.$$eval('img', (imgs) =>
      imgs.filter((i) => i.complete && i.currentSrc && i.naturalWidth === 0).map((i) => i.currentSrc));
    expect(broken, 'broken images').toEqual([]);
  });

  test('maps are set to lazy-load', async ({ page }) => {
    // The home page embeds Google Maps twice (TrustSection and the footer).
    // Native lazy-loading's fetch distance is a browser heuristic we don't
    // control, so rather than time exact network activity, check the thing
    // we actually implemented: both iframes declare loading="lazy".
    await page.goto('/');
    // TrustSection.jsx also contains a map, but it isn't imported by any
    // page in this codebase, so only the footer's map actually renders here.
    const maps = page.locator('iframe[src*="google.com/maps"]');
    await expect(maps).toHaveCount(1);
    await expect(maps).toHaveAttribute('loading', 'lazy');
  });

  test('static files are cached and text is gzipped', async ({ request }) => {
    const html = await (await request.get('/')).text();
    const js = html.match(/src="(\/assets\/[^"]+\.js)"/)?.[1];
    expect(js, 'main script found in index.html').toBeTruthy();

    const res = await request.get(js);
    expect(res.headers()['cache-control']).toContain('immutable');
    expect(res.headers()['content-encoding']).toBe('gzip');

    const index = await request.get('/');
    expect(index.headers()['cache-control']).toBe('no-cache');
  });

  test('security headers are present', async ({ request }) => {
    const h = (await request.get('/')).headers();
    expect(h['x-content-type-options']).toBe('nosniff');
    expect(h['x-frame-options']).toBe('SAMEORIGIN');
    expect(h['referrer-policy']).toBeTruthy();
  });

  test('page has a meta description', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /automotive components/i);
  });
});
