import { test as base, expect, type Page } from '@playwright/test';

type AdminFixtures = {
  adminPage: Page;
};

export const test = base.extend<AdminFixtures>({
  adminPage: async ({ page }, use) => {

    // Setup
    await page.goto('/wp-admin/');

    await expect(page).toHaveURL(/\/wp-admin(?:\/|$|\?)/);

    await expect(
      page.getByRole('heading', { name: 'Dashboard', exact: true })
    ).toBeVisible();

    // Provide the prepared page to the test
    await use(page);

    // Teardown can be added here later
  },
});

export { expect };