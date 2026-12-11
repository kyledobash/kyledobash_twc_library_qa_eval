const { test, expect } = require('@playwright/test');

test.skip(!process.env.BASE_URL, 'Set BASE_URL in .env before running application tests.');

test('application is reachable', async ({ page }) => {
  const response = await page.goto('/');

  expect(response).not.toBeNull();
  expect(response.status()).toBeLessThan(500);
});
