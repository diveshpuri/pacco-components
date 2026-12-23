import { test, expect } from '@playwright/test';

const visibleLink = (page, href) => page.locator(`a[href="${href}"]:visible`).first();

test.describe('Desktop navigation', () => {
  test.use({ viewport: { width: 1280, height: 800 } });

  for (const [href, url] of [['/about', /\/about$/], ['/manufacturing', /\/manufacturing$/], ['/rnd', /\/rnd$/], ['/contact', /\/contact$/]]) {
    test(`menu link ${href}`, async ({ page }) => {
      await page.goto('/');
      await visibleLink(page, href).click();
      await expect(page).toHaveURL(url);
    });
  }

  test('Products dropdown lists the product categories', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: /^Products/ }).click();
    await expect(visibleLink(page, '/products/carburetors')).toBeVisible();
    await expect(visibleLink(page, '/products/fuel-management')).toBeVisible();
    await visibleLink(page, '/products/carburetors').click();
    await expect(page).toHaveURL(/\/products\/carburetors$/);
  });

  test('hamburger is hidden', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('button', { name: 'Toggle navigation menu' })).toBeHidden();
  });
});

test.describe('Tablet width uses the mobile menu', () => {
  test.use({ viewport: { width: 820, height: 1180 } });

  test('hamburger visible, desktop menu hidden', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('button', { name: 'Toggle navigation menu' })).toBeVisible();
    // Scoped to <nav>: the footer has its own "/rnd" link further down the
    // page, and Playwright's :visible does not care about scroll position.
    await expect(page.locator('nav a[href="/rnd"]:visible')).toHaveCount(0);
  });
});

test.describe('Mobile menu', () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test('opens, navigates and closes', async ({ page }) => {
    await page.goto('/');
    const toggle = page.getByRole('button', { name: 'Toggle navigation menu' });
    await toggle.click();
    await visibleLink(page, '/about').click();
    await expect(page).toHaveURL(/\/about$/);
    // menu closes after choosing a link: the open mobile menu should unmount
    // (scoped the same way as above, since the footer link is unaffected)
    await expect(page.locator('nav a[href="/rnd"]:visible')).toHaveCount(0);
  });
});
