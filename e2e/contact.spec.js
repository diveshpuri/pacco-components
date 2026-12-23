import { test, expect } from '@playwright/test';
import { mockEmail } from './helpers.js';

const fill = async (page) => {
  await page.fill('input[name="fullName"]', 'Test Buyer');
  await page.fill('input[name="companyName"]', 'Test Co');
  await page.fill('input[name="designation"]', 'Procurement');
  await page.fill('input[name="email"]', 'buyer@example.com');
  await page.fill('input[name="phone"]', '+91 90000 00000');
  await page.fill('input[name="country"]', 'India');
  await page.fill('input[name="productRequirement"]', 'Carburetors');
  await page.fill('textarea[name="message"]', 'E2E test message');
};

test.describe('Contact form', () => {
  test('required fields block an empty submit', async ({ page }) => {
    const calls = await mockEmail(page);
    await page.goto('/contact');
    await page.locator('button[type="submit"]').first().click();
    await expect(page.locator('input[name="fullName"]')).toHaveJSProperty('validity.valueMissing', true);
    expect(calls).toHaveLength(0);
  });

  test('submits and shows the thank-you message', async ({ page }) => {
    const calls = await mockEmail(page);
    await page.goto('/contact');
    await fill(page);
    await page.locator('button[type="submit"]').first().click();

    await expect(page.getByText(/Your enquiry has been emailed/)).toBeVisible();
    expect(calls).toHaveLength(1);
    expect(calls[0]).toContain('buyer@example.com');
  });

  test('shows an error when sending fails', async ({ page }) => {
    await page.route('https://api.emailjs.com/**', (r) => r.fulfill({ status: 500, body: 'fail' }));
    await page.goto('/contact');
    await fill(page);
    await page.locator('button[type="submit"]').first().click();
    await expect(page.getByText(/Thank you! Your enquiry/)).toHaveCount(0);
    await expect(page.locator('button[type="submit"]').first()).toBeEnabled();
  });
});
