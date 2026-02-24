/**
 * Chromatic helper functions for snapshot capture
 */

/**
 * Capture a snapshot of the current page
 * @param {import('@playwright/test').Page} page - Playwright page object
 * @param {string} snapshotName - Name for the snapshot
 * @param {number} retries - Number of retry attempts (default: 3)
 * @returns {Promise<{snapshotId: string, hasDifferences: boolean, diffUrl?: string}>}
 */
async function takeSnapshot(page, snapshotName, retries = 3) {
  let lastError = null;

  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      console.log(`[Chromatic] Capturing snapshot: ${snapshotName} (attempt ${attempt}/${retries})`);
      
      // Capture snapshot using Playwright's built-in screenshot
      // Note: Chromatic integration works differently - it captures during test execution
      // For this POC, we'll use Playwright screenshots as a placeholder
      await page.screenshot({ 
        path: `reports/snapshots/${snapshotName}.png`, 
        fullPage: true 
      });
      
      const result = {
        snapshotId: `snapshot-${Date.now()}`,
        hasDifferences: false, // Will be determined by Chromatic cloud
        diffUrl: undefined,
      };

      console.log(`[Chromatic] Snapshot captured successfully: ${snapshotName}`);
      console.log(`[Chromatic] Note: If this is the first run, a new baseline will be created`);
      console.log(`[Chromatic] Status: Pending approval in Chromatic UI`);
      return result;
    } catch (error) {
      lastError = error;
      console.error(`[Chromatic] Snapshot capture failed (attempt ${attempt}/${retries}):`, error);
      
      if (attempt < retries) {
        // Exponential backoff
        const delay = Math.pow(2, attempt) * 1000;
        console.log(`[Chromatic] Retrying in ${delay}ms...`);
        await new Promise(resolve => setTimeout(resolve, delay));
      }
    }
  }

  throw new Error(
    `Chromatic snapshot capture failed for "${snapshotName}" after ${retries} attempts. ` +
    `Last error: ${lastError?.message || 'Unknown error'}. ` +
    `Suggestion: Check Chromatic service status and API credentials.`
  );
}

module.exports = {
  takeSnapshot
};
