const { Given, When, Then } = require('@cucumber/cucumber');

Given('user has created {int} products', async function(count) {
  if (!this.page) {
    throw new Error('Page is not initialized');
  }
  
  console.log(`[Step] Creating ${count} products`);
  
  for (let i = 1; i <= count; i++) {
    await this.page.goto('http://localhost:5173/products/add');
    await this.page.waitForLoadState('networkidle');
    
    await this.page.fill('#name', `Test Product ${i}`);
    await this.page.fill('#price', `${(i * 10).toFixed(2)}`);
    await this.page.fill('#description', `Description for test product ${i}`);
    
    await this.page.click('button[type="submit"]');
    await this.page.waitForURL('**/products');
  }
  
  console.log(`[Step] Created ${count} products successfully`);
});

Given('user has created a product', async function() {
  if (!this.page) {
    throw new Error('Page is not initialized');
  }
  
  console.log('[Step] Creating a test product');
  
  await this.page.goto('http://localhost:5173/products/add');
  await this.page.waitForLoadState('networkidle');
  
  await this.page.fill('#name', 'Test Product');
  await this.page.fill('#price', '99.99');
  await this.page.fill('#description', 'Test product description');
  
  await this.page.click('button[type="submit"]');
  await this.page.waitForURL('**/products');
  
  // Extract product ID from the edit link
  const editLink = await this.page.locator('a:has-text("Edit")').first().getAttribute('href');
  if (editLink) {
    const productId = editLink.split('/').pop();
    this.createdProductId = productId;
    console.log('[Step] Created product with ID:', productId);
  }
});

When('user fills in product details', async function() {
  if (!this.page) {
    throw new Error('Page is not initialized');
  }
  
  await this.page.fill('#name', 'New Product');
  await this.page.fill('#price', '49.99');
  await this.page.fill('#description', 'A brand new product');
  console.log('[Step] Filled in product details');
});

When('user submits the product form', async function() {
  if (!this.page) {
    throw new Error('Page is not initialized');
  }
  
  await this.page.click('button[type="submit"]');
  console.log('[Step] Submitted product form');
});

When('user updates product details', { timeout: 10000 }, async function() {
  if (!this.page) {
    throw new Error('Page is not initialized');
  }
  
  try {
    // Wait for the form to be ready
    await this.page.waitForSelector('#name', { state: 'visible', timeout: 8000 });
    
    // Clear existing values and fill new ones
    await this.page.fill('#name', 'Updated Product Name');
    await this.page.fill('#price', '79.99');
    console.log('[Step] Updated product details');
  } catch (error) {
    console.error('[Step] Failed to update product details:', error);
    // Take a screenshot for debugging
    await this.page.screenshot({ path: 'reports/snapshots/error-update-details.png' });
    throw error;
  }
});

When('user submits the update form', async function() {
  if (!this.page) {
    throw new Error('Page is not initialized');
  }
  
  await this.page.click('button[type="submit"]');
  console.log('[Step] Submitted update form');
});

Then('user should be redirected to the product listing page', async function() {
  if (!this.page) {
    throw new Error('Page is not initialized');
  }
  
  await this.page.waitForURL('**/products', { timeout: 5000 });
  console.log('[Step] Redirected to product listing page');
});
