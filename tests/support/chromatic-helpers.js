/**
 * Chromatic helper functions for cloud-based visual regression testing
 * 
 * IMPORTANT: This helper integrates with Chromatic Cloud for baseline storage and comparison.
 * 
 * How it works:
 * 1. Snapshots are captured and uploaded to Chromatic Cloud
 * 2. Chromatic compares against stored baselines in the cloud
 * 3. First run creates baseline automatically
 * 4. Subsequent runs compare against baseline and show diffs in Chromatic UI
 * 5. You approve/reject changes in Chromatic dashboard
 * 
 * Setup Required:
 * 1. Create account at https://www.chromatic.com/
 * 2. Create a project and get your project token
 * 3. Set CHROMATIC_PROJECT_TOKEN in .env file
 * 4. Run: npm run chromatic
 */

const { chromatic } = require('@chromatic-com/playwright');

/**
 * Capture a snapshot using Chromatic Cloud
 * This integrates with Chromatic's cloud service for baseline storage and comparison
 * 
 * @param {import('@playwright/test').Page} page - Playwright page object
 * @param {string} snapshotName - Name for the snapshot (used as identifier in Chromatic)
 * @param {number} retries - Number of retry attempts (default: 3)
 * @returns {Promise<{snapshotId: string, hasDifferences: boolean, diffUrl?: string}>}
 */
async function takeSnapshot(page, snapshotName, retries = 3) {
  let lastError = null;

  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      console.log(`[Chromatic Cloud] Capturing snapshot: ${snapshotName} (attempt ${attempt}/${retries})`);
      
      // Use Chromatic's Playwright integration to capture and upload to cloud
      // This will:
      // 1. Capture the current page state
      // 2. Upload to Chromatic Cloud
      // 3. Compare with baseline (if exists)
      // 4. Return comparison results
      const result = await chromatic(page, snapshotName, {
        // Wait for page to be fully loaded
        delay: 300,
        // Disable animations for consistent snapshots
        pauseAnimationAtEnd: true,
        // Full page capture
        fullPage: true,
      });
      
      console.log(`[Chromatic Cloud] Snapshot uploaded successfully: ${snapshotName}`);
      console.log(`[Chromatic Cloud] Snapshot ID: ${result.snapshotId || 'pending'}`);
      
      if (result.isNewBaseline) {
        console.log(`[Chromatic Cloud] ✓ New baseline created in cloud`);
        console.log(`[Chromatic Cloud] This snapshot will be used for future comparisons`);
      } else if (result.hasDifferences) {
        console.log(`[Chromatic Cloud] ⚠ Visual differences detected!`);
        console.log(`[Chromatic Cloud] Review changes at: ${result.diffUrl || 'Chromatic dashboard'}`);
      } else {
        console.log(`[Chromatic Cloud] ✓ No visual changes detected`);
      }
      
      return {
        snapshotId: result.snapshotId || `snapshot-${Date.now()}`,
        hasDifferences: result.hasDifferences || false,
        diffUrl: result.diffUrl,
        isNewBaseline: result.isNewBaseline || false,
      };
    } catch (error) {
      lastError = error;
      console.error(`[Chromatic Cloud] Snapshot capture failed (attempt ${attempt}/${retries}):`, error.message);
      
      // Check for common configuration issues
      if (error.message.includes('CHROMATIC_PROJECT_TOKEN')) {
        console.error(`[Chromatic Cloud] ERROR: Missing CHROMATIC_PROJECT_TOKEN`);
        console.error(`[Chromatic Cloud] Please set your token in .env file`);
        console.error(`[Chromatic Cloud] Get your token from: https://www.chromatic.com/`);
        throw error; // Don't retry for config issues
      }
      
      if (attempt < retries) {
        // Exponential backoff
        const delay = Math.pow(2, attempt) * 1000;
        console.log(`[Chromatic Cloud] Retrying in ${delay}ms...`);
        await new Promise(resolve => setTimeout(resolve, delay));
      }
    }
  }

  throw new Error(
    `Chromatic Cloud snapshot capture failed for "${snapshotName}" after ${retries} attempts. ` +
    `Last error: ${lastError?.message || 'Unknown error'}. ` +
    `\n\nTroubleshooting:` +
    `\n1. Verify CHROMATIC_PROJECT_TOKEN is set in .env` +
    `\n2. Check internet connection` +
    `\n3. Verify Chromatic service status at https://status.chromatic.com/` +
    `\n4. Review setup guide in CHROMATIC_COMPLETE_GUIDE.md`
  );
}

module.exports = {
  takeSnapshot
};
