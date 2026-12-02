import { test, expect } from '@playwright/test';

test('UI displays products from mocked API response', async ({ page }) => {

  // Open the local application
  await page.goto('/');

  // Intercept the API request
  await page.route('**/api/products', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        products: [
          { id: 1, name: 'Mock T-Shirt', price: 599 },
          { id: 2, name: 'Mock Coffee Mug', price: 299 },
          { id: 3, name: 'Mock Notebook', price: 149 },
        ],
      }),
    });
  });

  // Create a simple demo UI that fetches the API
  await page.setContent(`
    <h1>Products</h1>
    <ul id="products"></ul>

    <script>
      fetch('/api/products')
        .then(response => response.json())
        .then(data => {
          const list = document.querySelector('#products');

          data.products.forEach(product => {
            const item = document.createElement('li');
            item.textContent = product.name + ' - ₹' + product.price;
            list.appendChild(item);
          });
        });
    </script>
  `);

  // Verify mocked data appears in the UI
  await expect(page.getByText('Mock T-Shirt - ₹599')).toBeVisible();
  await expect(page.getByText('Mock Coffee Mug - ₹299')).toBeVisible();
  await expect(page.getByText('Mock Notebook - ₹149')).toBeVisible();
});