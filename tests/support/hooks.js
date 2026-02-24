const { Before, After, AfterAll, BeforeAll } = require('@cucumber/cucumber');

BeforeAll(async function() {
  console.log('[Hooks] Starting test suite...');
  // Dev server is started by Playwright config or manually
});

Before(async function() {
  try {
    await this.init();
  } catch (error) {
    console.error('[Hooks] Failed to initialize browser:', error);
    throw error;
  }
});

After(async function() {
  try {
    await this.cleanup();
  } catch (error) {
    console.error('[Hooks] Failed to cleanup browser:', error);
    // Don't throw to allow other scenarios to continue
  }
});

AfterAll(async function() {
  console.log('[Hooks] Test suite completed');
  console.log('[Hooks] Snapshots have been captured and will be uploaded to Chromatic');
  console.log('[Hooks] Run: npx chromatic --playwright -t=<YOUR_TOKEN> to upload and compare');
});
