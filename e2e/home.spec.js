import { test, expect } from '@playwright/test';

test.describe('Homepage banner', () => {
  test('headline shows, then fades out while the video stays', async ({ page }) => {
    await page.goto('/');
    const headline = page.getByRole('heading', { name: /Fueling Efficiency\. Igniting Performance\./ });
    const overlay = headline.locator('..');

    await expect(headline).toBeVisible();
    await expect(overlay).toHaveCSS('opacity', '1');

    // Fades after about 5 seconds (plus a 1 second transition)
    await expect(overlay).toHaveCSS('opacity', '0', { timeout: 10_000 });
    await expect(page.locator('video').first()).toBeAttached();
  });

  test('Request Quote opens the contact page', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: 'Request Quote' }).click();
    await expect(page).toHaveURL(/\/contact$/);
  });

  test('video has a poster and a mobile source', async ({ page }) => {
    await page.goto('/');
    const video = page.locator('video').first();
    await expect(video).toHaveAttribute('poster', '/images/hero-poster.jpg');
    await expect(video.locator('source[media]')).toHaveAttribute('src', '/videos/banner-mobile.mp4');
  });
});

test.describe('Footer', () => {
  test('keeps the disclaimer and drops the trademark line', async ({ page }) => {
    await page.goto('/');
    const footer = page.locator('footer');
    await footer.scrollIntoViewIfNeeded();
    await expect(footer).toContainText('Disclaimer: Trademark');
    await expect(footer).not.toContainText('is a registered trademark');
  });
});
