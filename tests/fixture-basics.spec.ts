import { test, expect } from '@playwright/test';

test('understand the page fixture', async ({ page }) => {
  await page.goto('/');

  console.log('Page URL:', page.url());

  await expect(page).toHaveTitle('e2e-test');
});