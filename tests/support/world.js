const { World, setWorldConstructor } = require('@cucumber/cucumber');
const { chromium } = require('@playwright/test');

/**
 * Custom World class for Cucumber tests
 * Manages browser and page instances for each scenario
 */
class CustomWorld extends World {
  constructor(options) {
    super(options);
    this.browser = null;
    this.page = null;
    this.snapshotResult = null;
  }

  /**
   * Initialize browser and page for the scenario
   */
  async init() {
    console.log('[World] Initializing browser...');
    try {
      this.browser = await chromium.launch({
        headless: true,
      });
      this.page = await this.browser.newPage();
      console.log('[World] Browser initialized successfully');
    } catch (error) {
      console.error('[World] Failed to launch Chrome browser');
      console.error('[World] Reason:', error.message);
      console.error('[World] ');
      console.error('[World] Run: npx playwright install chromium');
      console.error('[World] ');
      console.error('[World] Chromatic requires Chrome browser for visual testing.');
      throw error;
    }
  }

  /**
   * Cleanup browser resources after the scenario
   */
  async cleanup() {
    console.log('[World] Cleaning up browser resources...');
    if (this.page) {
      await this.page.close();
    }
    if (this.browser) {
      await this.browser.close();
    }
    console.log('[World] Cleanup completed');
  }
}

setWorldConstructor(CustomWorld);

module.exports = { CustomWorld };
