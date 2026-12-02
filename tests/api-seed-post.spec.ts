
import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

test('Create WordPress post through API and verify in UI', async ({ page }) => {
  const baseURL = process.env.WC_BASE_URL;
  const username = process.env.WP_USERNAME;
  const appPassword = process.env.WP_APP_PASSWORD;

  expect(baseURL).toBeTruthy();
  expect(username).toBeTruthy();
  expect(appPassword).toBeTruthy();

  // Create Basic Authentication credentials
  const authToken = Buffer.from(
    `${username}:${appPassword}`
  ).toString('base64');

  const headers = {
    Authorization: `Basic ${authToken}`,
    'Content-Type': 'application/json',
  };

  const siteURL = baseURL!.replace(/\/+$/, '');

  // Unique test data
  const postTitle = `Playwright API Test ${Date.now()}`;
  const postContent = 'This post was created through an API request using Playwright test automation.';

  let postId: number | undefined;

  try {
    // Step 1: Create a WordPress post through REST API
    const createResponse = await fetch(
      `${siteURL}/wp-json/wp/v2/posts`,
      {
        method: 'POST',
        headers,
        body: JSON.stringify({
          title: postTitle,
          content: postContent,
          status: 'publish',
        }),
      }
    );

    const responseBody = await createResponse.text();

    console.log('API Status:', createResponse.status);
    console.log('API Response:', responseBody);

    expect(
      createResponse.status,
      responseBody
    ).toBe(201);

    const post = JSON.parse(responseBody);
    postId = post.id;

    console.log('Created Post ID:', postId);
    console.log('Post URL:', post.link);

    // Step 2: Open the created post in the browser
    await page.goto(post.link);

    // Step 3: Verify the post in the UI
    await expect(
  page.locator('h1.wp-block-post-title')
).toHaveText(postTitle);

    await expect(
      page.getByText(postContent, {
        exact: true,
      })
    ).toBeVisible();

    console.log('Post successfully verified in UI');

  } finally {
    // Step 4: Delete the test post through API
    if (postId) {
      const deleteResponse = await fetch(
        `${siteURL}/wp-json/wp/v2/posts/${postId}?force=true`,
        {
          method: 'DELETE',
          headers,
        }
      );

      console.log('Cleanup Status:', deleteResponse.status);
    }
  }
});
