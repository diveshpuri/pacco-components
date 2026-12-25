// Chromium bundled with Playwright has no H.264 support, so the hero video
// can't play in tests. That error is expected and ignored.
export const IGNORED_ERRORS = [/Video Load Error/i, /Failed to load resource.*(maps|google)/i];

export function trackErrors(page) {
  const errors = [];
  page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
  page.on('console', (m) => {
    if (m.type() !== 'error') return;
    const text = m.text();
    if (!IGNORED_ERRORS.some((re) => re.test(text))) errors.push(`console: ${text}`);
  });
  return errors;
}

// Never send real enquiries: intercept EmailJS and record the calls.
export async function mockEmail(page) {
  const calls = [];
  await page.route('https://api.emailjs.com/**', async (route) => {
    calls.push(route.request().postData() || '');
    await route.fulfill({ status: 200, contentType: 'text/plain', body: 'OK' });
  });
  return calls;
}

// Scroll through the page so lazy-loaded images and frames get requested.
export async function scrollToBottom(page) {
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 600) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 120));
    }
  });
}
