const { Given } = require('@cucumber/cucumber');

Given('user is on the product listing page', async function() {
  if (!this.page) {
    throw new Error('Page is not initialized');
  }
  
  await this.page.goto('http://localhost:5173/products');
  await this.page.waitForLoadState('networkidle');
  console.log('[Step] Navigated to product listing page');
});

Given('user is on the add product page', async function() {
  if (!this.page) {
    throw new Error('Page is not initialized');
  }
  
  await this.page.goto('http://localhost:5173/products/add');
  await this.page.waitForLoadState('networkidle');
  console.log('[Step] Navigated to add product page');
});

Given('user is on the edit product page for that product', async function() {
  if (!this.page) {
    throw new Error('Page is not initialized');
  }
  
  // Assumes a product was created and stored in context
  const productId = this.createdProductId;
  if (!productId) {
    throw new Error('No product ID found in context');
  }
  
  await this.page.goto(`http://localhost:5173/products/edit/${productId}`);
  await this.page.waitForLoadState('networkidle');
  console.log('[Step] Navigated to edit product page');
});
