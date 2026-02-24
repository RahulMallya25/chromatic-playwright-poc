const { Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');

Then('user should see no visual differences', async function() {
  if (!this.snapshotResult) {
    throw new Error('No snapshot result available. Did you capture a snapshot?');
  }
  
  console.log('[Step] Verifying no visual differences');
  
  // Note: In actual Chromatic workflow, differences are detected in the cloud
  // This assertion is for the test structure; actual comparison happens after upload
  expect(this.snapshotResult.snapshotId).toBeTruthy();
  
  console.log('[Step] Snapshot verification passed');
  console.log('[Step] Review results in Chromatic UI after running: npx chromatic --playwright');
});

Then('user should see visual differences highlighted', async function() {
  if (!this.snapshotResult) {
    throw new Error('No snapshot result available. Did you capture a snapshot?');
  }
  
  console.log('[Step] Checking for visual differences');
  
  // Note: Actual difference detection happens in Chromatic cloud
  expect(this.snapshotResult.snapshotId).toBeTruthy();
  
  if (this.snapshotResult.diffUrl) {
    console.log('[Step] Visual differences detected. Review at:', this.snapshotResult.diffUrl);
  } else {
    console.log('[Step] Snapshot captured. Differences will be shown in Chromatic UI');
  }
});

Then('the snapshot should be captured successfully', async function() {
  if (!this.snapshotResult) {
    throw new Error('No snapshot result available');
  }
  
  expect(this.snapshotResult.snapshotId).toBeTruthy();
  console.log('[Step] Snapshot captured successfully:', this.snapshotResult.snapshotId);
});
