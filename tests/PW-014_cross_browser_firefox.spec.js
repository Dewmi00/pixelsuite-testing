// tests/PW-014_cross_browser_firefox.spec.js
// ─────────────────────────────────────────────────────────────────────────────
// Test Case ID  : PW-014
// Feature       : Crop Feature — Cross-Browser Compatibility (Firefox)
// Test Type     : Playwright Automation — Compatibility
// Designed By   : Prasadi Dewmini
// Date          : 29 May 2026
// Note          : This test runs on the Firefox project defined in
//                 playwright.config.js. Execute with:
//                 npx playwright test --project=firefox
// ─────────────────────────────────────────────────────────────────────────────

const { test, expect } = require('@playwright/test');
const path = require('path');

test('PW-014: Cross-browser Firefox — Navigate to Crop PNG page and upload valid image', async ({ page, browserName }) => {

  // Step 1: Log which browser is running this test
  console.log(`Running PW-014 on browser: ${browserName}`);

  // Step 2: Navigate to PixelsSuite homepage
  await page.goto('https://www.pixelssuite.com/');
  await expect(page).toHaveTitle(/PixelsSuite|pixels/i);

  // Step 3: Navigate to Crop PNG via top navigation
  await page.click('text=Crop');
  await page.click('text=Crop PNG');
  await expect(page).toHaveURL(/crop/i);

  // Step 4: Verify upload zone is visible in Firefox
  const uploadZone = page.locator('text=Drag and drop your file here').or(
    page.locator('[class*="upload"]').first()
  ).first();
  await expect(uploadZone).toBeVisible();

  // Step 5: Verify Select files button is visible in Firefox
  const selectBtn = page.locator('text=Select files').or(
    page.locator('button:has-text("Select")').first()
  ).first();
  await expect(selectBtn).toBeVisible();

  // Step 6: Upload valid PNG in Firefox
  const fileInput = page.locator('input[type="file"]').first();
  const filePath = path.join(__dirname, '../test-data/valid-image.png');
  await fileInput.setInputFiles(filePath);

  // Step 7: Wait for response
  await page.waitForTimeout(3000);

  // Step 8: Assert crop editor loaded in Firefox
  const editorLoaded = page.locator('img[src*="blob"], canvas, [class*="crop"], [class*="editor"]').first();
  await expect(editorLoaded).toBeVisible({ timeout: 10000 });

  // Step 9: Assert no error message
  const errorMsg = page.locator('[class*="error"], [class*="alert"]').first();
  const hasError = await errorMsg.isVisible().catch(() => false);
  expect(hasError).toBe(false);

  // Step 10: Screenshot evidence (labelled with browser name)
  await page.screenshot({
    path: `test-results/PW-014-cross-browser-${browserName}-crop-png.png`,
    fullPage: true
  });

  console.log(`PW-014 completed successfully on ${browserName}`);

});
