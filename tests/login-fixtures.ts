import { test as base, expect, type Page } from '@playwright/test';

type LoginFixtures = {
  loggedInPage: Page;
};

export const test = base.extend<LoginFixtures>({
  loggedInPage: async ({ page }, use) => {
    const username = process.env.WP_ADMIN_USERNAME;
    const password = process.env.WP_ADMIN_PASSWORD;

    if (!username || !password) {
      throw new Error(
        'Set WP_ADMIN_USERNAME and WP_ADMIN_PASSWORD in your .env file.'
      );
    }

    // Clear any existing authentication cookies
    await page.context().clearCookies();

    // Login to WordPress
    await page.goto('/wp-login.php');

    await page.locator('#user_login').fill(username);
    await page.locator('#user_pass').fill(password);
    await page.locator('#wp-submit').click();

    // Verify successful login
    await expect(page).toHaveURL(/\/wp-admin(?:\/|$|\?)/);

    // Make the logged-in page available to tests
    await use(page);
  },
});

export { expect };