import { test, expect } from '@playwright/test';
import { trackErrors } from './helpers.js';

const ROUTES = [
  '/', '/about', '/contact', '/manufacturing', '/rnd',
  '/products/carburetors', '/products/fuel-management', '/products/fuel-pumps',
];

for (const route of ROUTES) {
  test(`page loads cleanly: ${route}`, async ({ page }) => {
    const errors = trackErrors(page);
    const failed = [];
    page.on('response', (r) => {
      const url = new URL(r.url());
      if (url.origin === new URL(page.url() || 'http://localhost').origin || url.hostname === 'localhost') {
        if (r.status() >= 400) failed.push(`${r.status()} ${url.pathname}`);
      }
    });

    const res = await page.goto(route);
    expect(res.status()).toBe(200);
    await expect(page.locator('#root')).not.toBeEmpty();
    await expect(page.locator('nav').first()).toBeVisible();
    // The hero video autoplays and keeps streaming, so the network never
    // goes fully idle here; give async console errors a moment instead.
    await page.waitForTimeout(1500);

    expect(failed, 'same-site requests that failed').toEqual([]);
    expect(errors, 'JavaScript errors').toEqual([]);
  });
}

test('unknown file returns a real 404', async ({ request }) => {
  const res = await request.get('/style.css');
  expect(res.status()).toBe(404);
});
