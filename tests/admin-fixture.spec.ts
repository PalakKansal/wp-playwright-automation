import { test, expect } from './fixtures';

test('adminPage fixture provides access to WordPress dashboard', async ({ adminPage }) => {

  // The fixture has already navigated to the dashboard
  // and verified that it is visible.

  await expect(
    adminPage.getByRole('heading', { name: 'Dashboard', exact: true })
  ).toBeVisible();

  console.log('Admin dashboard accessed using custom fixture');
});