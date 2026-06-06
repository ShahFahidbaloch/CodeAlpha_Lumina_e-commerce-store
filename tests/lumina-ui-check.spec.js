const { test, expect } = require('@playwright/test');

test('Lumina storefront renders and key interactions work', async ({ page }) => {
  await page.goto('http://127.0.0.1:5173/index.html');
  await expect(page.locator('h1')).toContainText('Timeless essentials');
  await expect(page.locator('.premium-product-card')).toHaveCount(4, { timeout: 12000 });

  await page.locator('#dark-mode-toggle').click();
  await expect(page.locator('html')).toHaveClass(/dark/);

  await page.locator('#cart-toggle').click();
  await expect(page.locator('#cart-drawer')).not.toHaveClass(/translate-x-full/);
  await page.locator('#close-drawer').click();
  await expect(page.locator('#cart-drawer')).toHaveClass(/translate-x-full/);

  await page.locator('.premium-product-card .quick-action').first().click();
  await expect(page.locator('#cart-drawer')).not.toHaveClass(/translate-x-full/);
  await expect(page.locator('.cart-count-badge').first()).toContainText('1');

  await page.locator('.premium-product-card .wishlist-button').first().click();
  const wishlist = await page.evaluate(() => JSON.parse(localStorage.getItem('lumina_wishlist') || '[]'));
  expect(wishlist.length).toBeGreaterThan(0);

  await page.goto('http://127.0.0.1:5173/shop.html');
  await expect(page.locator('.premium-product-card')).toHaveCount(8, { timeout: 12000 });
  await page.locator('#search-input').fill('linen');
  await expect(page.locator('.premium-product-card')).toHaveCount(3);

  await page.goto('http://127.0.0.1:5173/product.html?id=lumina-ceramic-mug');
  await expect(page.locator('#prod-title')).toContainText('Artisan Ceramic Mug', { timeout: 12000 });
  await page.locator('#product-wishlist-btn').click();
  await page.locator('#add-to-cart-btn').click();
  await expect(page.locator('#cart-drawer')).not.toHaveClass(/translate-x-full/);
});

test('Requested pages render core Lumina surfaces', async ({ page }) => {
  const checks = [
    ['cart.html', '#cart-page-content'],
    ['checkout.html', '#checkout-form'],
    ['login.html', '#login-form'],
    ['register.html', '#register-form']
  ];

  for (const [path, selector] of checks) {
    await page.goto(`http://127.0.0.1:5173/${path}`);
    await expect(page.locator('header')).toBeVisible();
    await expect(page.locator(selector)).toBeVisible();
    await expect(page.locator('#cart-drawer')).toHaveClass(/translate-x-full/);
  }
});

test('Mobile storefront remains usable', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('http://127.0.0.1:5173/shop.html');
  await expect(page.locator('header')).toBeVisible();
  await expect(page.locator('.premium-product-card')).toHaveCount(8, { timeout: 12000 });
  await page.locator('.premium-product-card .quick-action').first().click();
  await expect(page.locator('#cart-drawer')).not.toHaveClass(/translate-x-full/);
});
