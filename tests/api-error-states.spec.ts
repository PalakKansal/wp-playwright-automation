
import { test, expect } from '@playwright/test';

test('UI handles a 500 server error gracefully', async ({ page }) => {

  // Intercept the products API and return a server error
  await page.route('**/api/products', async (route) => {
    await route.fulfill({
      status: 500,
      contentType: 'application/json',
      body: JSON.stringify({
        message: 'Internal Server Error',
      }),
    });
  });

  // Open the application and display the demo UI
  await page.goto('/');

  await page.setContent(`
    <h1>Products</h1>
    <p id="status">Loading products...</p>
    <ul id="products"></ul>

    <script>
      fetch('/api/products')
        .then(response => {
          if (!response.ok) {
            throw new Error('Unable to load products');
          }
          return response.json();
        })
        .then(data => {
          document.querySelector('#status').textContent =
            data.products.length === 0
              ? 'No products available'
              : 'Products loaded successfully';
        })
        .catch(() => {
          document.querySelector('#status').textContent =
            'Unable to load products';
        });
    </script>
  `);

  // Verify that the error message is displayed
  await expect(page.getByText('Unable to load products')).toBeVisible();
});


test('UI handles an empty products response gracefully', async ({ page }) => {

  await page.route('http://localhost/api/products', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        products: [],
      }),
    });
  });

  await page.setContent(`
    <h1>Products</h1>
    <p id="status">Loading products...</p>
    <ul id="products"></ul>

    <script>
      fetch('http://localhost/api/products')
        .then(response => response.json())
        .then(data => {
          document.querySelector('#status').textContent =
            data.products.length === 0
              ? 'No products available'
              : 'Products loaded successfully';
        })
        .catch(() => {
          document.querySelector('#status').textContent =
            'Unable to load products';
        });
    </script>
  `, { waitUntil: 'load' });

  await expect(page.getByText('No products available')).toBeVisible();
});


test('UI handles a delayed products response', async ({ page }) => {

  await page.route('http://localhost/api/products', async (route) => {
    await new Promise(resolve => setTimeout(resolve, 3000));

    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        products: [{ id: 1, name: 'Laptop' }],
      }),
    });
  });

  await page.setContent(`
    <h1>Products</h1>
    <p id="status">Loading products...</p>

    <script>
      fetch('http://localhost/api/products')
        .then(response => response.json())
        .then(data => {
          document.querySelector('#status').textContent =
            data.products.length === 0
              ? 'No products available'
              : 'Products loaded successfully';
        });
    </script>
  `);

  await expect(page.getByText('Loading products...')).toBeVisible();

  await expect(page.getByText('Products loaded successfully'))
    .toBeVisible();
});