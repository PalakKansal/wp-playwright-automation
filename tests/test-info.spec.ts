import { test, expect } from '@playwright/test';

test('understand test.info()', async ({ page }) => {
  const testInfo = test.info();

  console.log('Test title:', testInfo.title);
  console.log('Browser project:', testInfo.project.name);
  console.log('Retry number:', testInfo.retry);
  console.log('Worker index:', testInfo.workerIndex);
  console.log('Parallel index:', testInfo.parallelIndex);

  await page.goto('/');

  await expect(page).toHaveTitle('e2e-test');
});