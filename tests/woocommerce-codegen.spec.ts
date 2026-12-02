//codegen generated

import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('http://e2e-test.local/');
  await page.locator('#modal-1-content').getByRole('link', { name: 'Shop' }).click();
  await page.getByText('Basic Black T-Shirt').click();
  await page.goto('http://e2e-test.local/shop/');
  await page.getByText('Classic Coffee Mug').click();
  await page.goto('http://e2e-test.local/shop/');
});

//refactor the test

// import { test, expect } from '@playwright/test';

test('user can open WooCommerce product pages from the shop', async ({ page }) => {
    await page.goto('http://e2e-test.local/');
    await page.locator('#modal-1-content').getByRole('link', { name: 'Shop' }).click();
    await expect(page).toHaveURL(/\/shop\/?/);

    await page.getByText('Basic Black T-Shirt').click();
    await expect(page.getByRole('heading', {
      name: 'Basic Black T-Shirt',
      exact: true
  })).toBeVisible();

    await page.goBack();
    await expect(page).toHaveURL(/\/shop\/?/);

    await page.getByText('Classic Coffee Mug').click();
    await expect(page.getByRole('heading', {
      name: 'Classic Coffee Mug',
      exact: true
    })).toBeVisible();

    await page.goBack();
    await expect(page).toHaveURL(/\/shop\/?/);
  });