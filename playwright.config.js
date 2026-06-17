// playwright.config.js
// PixelsSuite Crop Feature — Playwright Configuration
// Test Designed By: Prasadi Dewmini
// Date: 29 May 2026

const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({

  // Directory containing all test spec files
  testDir: './tests',

  // Run tests in parallel
  fullyParallel: false,

  // Retry once on failure to avoid flaky results
  retries: 1,

  // Single worker to avoid rate-limiting the live site
  workers: 1,

  // Reporter: HTML report saved to playwright-report/
  reporter: [
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
    ['list']
  ],

  // Global settings for all tests
  use: {
    // Base URL of the live site under test
    baseURL: 'https://www.pixelssuite.com',

    // Take screenshot only on failure
    screenshot: 'only-on-failure',

    // Record video only on failure
    video: 'retain-on-failure',

    // Capture trace on first retry
    trace: 'on-first-retry',

    // Viewport — Desktop Full HD
    viewport: { width: 1920, height: 1080 },

    // Action timeout
    actionTimeout: 15000,

    // Navigation timeout
    navigationTimeout: 30000,
  },

  // Output folder for screenshots, videos and traces
  outputDir: 'test-results/',

  // Global test timeout
  timeout: 60000,

  // Browser projects
  projects: [
    {
      // Primary: Google Chrome (Chromium engine)
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        viewport: { width: 1920, height: 1080 },
      },
    },
    {
      // Secondary: Firefox — cross-browser compatibility
      name: 'firefox',
      use: {
        ...devices['Desktop Firefox'],
        viewport: { width: 1920, height: 1080 },
      },
    },
  ],

});
