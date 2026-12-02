import { test as setup, expect } from '@playwright/test';

setup('authenticate as WordPress admin', async ({ page }) => {
  const username = process.env.WP_ADMIN_USERNAME;
  const password = process.env.WP_ADMIN_PASSWORD;

  if (!username || !password) {
    throw new Error(
      'Set WP_ADMIN_USERNAME and WP_ADMIN_PASSWORD in your .env file.'
    );
  }

  await page.goto('/wp-login.php');

console.log('Login URL:', page.url());
console.log('Page title:', await page.title());

const usernameField = page.locator('#user_login');

console.log('Username field count:', await usernameField.count());
console.log('Username field visible:', await usernameField.isVisible().catch(() => false));

console.log(
  'Page content:',
  (await page.locator('body').innerText()).slice(0, 1000)
);

await usernameField.fill(username);
await page.locator('#user_pass').fill(password);
await page.locator('#wp-submit').click();

console.log('URL after login:', page.url());

const loginError = await page.locator('#login_error').textContent().catch(() => null);
console.log('WordPress login error:', loginError || 'No login error displayed');
});