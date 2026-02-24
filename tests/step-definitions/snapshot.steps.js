const { When } = require('@cucumber/cucumber');
const { takeSnapshot } = require('../support/chromatic-helpers');

When('user compares the listing page with baseline image', async function() {
  if (!this.page) {
    throw new Error('Page is not initialized');
  }
  
  console.log('[Step] Capturing snapshot for product listing page');
  this.snapshotResult = await takeSnapshot(this.page, 'product-listing-page');
  console.log('[Step] Snapshot captured:', this.snapshotResult.snapshotId);
});

When('user compares the add product page with baseline image', async function() {
  if (!this.page) {
    throw new Error('Page is not initialized');
  }
  
  console.log('[Step] Capturing snapshot for add product page');
  this.snapshotResult = await takeSnapshot(this.page, 'add-product-page');
  console.log('[Step] Snapshot captured:', this.snapshotResult.snapshotId);
});

When('user compares the edit product page with baseline image', async function() {
  if (!this.page) {
    throw new Error('Page is not initialized');
  }
  
  console.log('[Step] Capturing snapshot for edit product page');
  this.snapshotResult = await takeSnapshot(this.page, 'edit-product-page');
  console.log('[Step] Snapshot captured:', this.snapshotResult.snapshotId);
});
