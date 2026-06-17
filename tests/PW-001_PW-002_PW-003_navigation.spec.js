// tests/PW-001_PW-002_navigation.spec.js
// ─────────────────────────────────────────────────────────────────────────────
// Test Case IDs : PW-001, PW-002, PW-003
// Feature       : Crop Feature — Navigation & Page Load
// Test Type     : Playwright Automation — Functional (Positive)
// Designed By   : Prasadi Dewmini
// Date          : 29 May 2026
// ─────────────────────────────────────────────────────────────────────────────

const { test, expect } = require('@playwright/test');

// ─── PW-001: Navigate to Crop PNG page and verify all UI controls ─────────────
test('PW-001: Navigate to Crop PNG page and verify key UI controls are visible', async ({ page }) => {

  // Step 1: Navigate to PixelsSuite homepage
  await page.goto('https://www.pixelssuite.com/');
  await expect(page).toHaveTitle(/PixelsSuite|pixels/i);

  // Step 2: Click Crop from the top navigation
  await page.click('text=Crop');

  // Step 3: Click "Crop PNG" from the dropdown menu
  await page.click('text=Crop PNG');

  // Step 4: Verify the page URL contains crop-related path
  await expect(page).toHaveURL(/crop/i);

  // Step 5: Verify the upload zone is visible
  const uploadZone = page.locator('text=Drag and drop your file here').or(
    page.locator('[class*="upload"], [class*="drop"], input[type="file"]').first()
  );
  await expect(uploadZone.first()).toBeVisible();

  // Step 6: Verify "Select files" button is visible
  const selectFilesBtn = page.locator('text=Select files').or(
    page.locator('button:has-text("Select")').first()
  );
  await expect(selectFilesBtn.first()).toBeVisible();

  // Step 7: Verify supported formats hint is visible
  const hint = page.locator('text=PNG').or(page.locator('text=20MB')).first();
  await expect(hint).toBeVisible();

  // Step 8: Verify Preview panel is visible with "No image yet" placeholder
  const preview = page.locator('text=Preview').or(page.locator('text=No image yet')).first();
  await expect(preview).toBeVisible();

  // Step 9: Take screenshot as evidence
  await page.screenshot({ path: 'test-results/PW-001-navigation-crop-png.png', fullPage: true });

});

// ─── PW-002: Navigate to Crop JPG page and verify key UI controls ─────────────
test('PW-002: Navigate to Crop JPG page and verify key UI controls are visible', async ({ page }) => {

  // Step 1: Navigate to PixelsSuite homepage
  await page.goto('https://www.pixelssuite.com/');

  // Step 2: Click Crop > Crop JPG
  await page.click('text=Crop');
  await page.click('text=Crop JPG');

  // Step 3: Verify URL
  await expect(page).toHaveURL(/crop/i);

  // Step 4: Verify upload zone visible
  await expect(
    page.locator('text=Drag and drop your file here').or(
      page.locator('[class*="upload"]').first()
    ).first()
  ).toBeVisible();

  // Step 5: Verify Select files button
  await expect(
    page.locator('text=Select files').or(page.locator('button:has-text("Select")').first()).first()
  ).toBeVisible();

  // Screenshot evidence
  await page.screenshot({ path: 'test-results/PW-002-navigation-crop-jpg.png', fullPage: true });

});

// ─── PW-003: Navigate to Crop WEBP page and verify key UI controls ────────────
test('PW-003: Navigate to Crop WEBP page and verify key UI controls are visible', async ({ page }) => {

  // Step 1: Navigate to PixelsSuite homepage
  await page.goto('https://www.pixelssuite.com/');

  // Step 2: Click Crop > Crop WEBP
  await page.click('text=Crop');
  await page.click('text=Crop WEBP');

  // Step 3: Verify URL
  await expect(page).toHaveURL(/crop/i);

  // Step 4: Verify upload zone visible
  await expect(
    page.locator('text=Drag and drop your file here').or(
      page.locator('[class*="upload"]').first()
    ).first()
  ).toBeVisible();

  // Step 5: Verify Select files button
  await expect(
    page.locator('text=Select files').or(page.locator('button:has-text("Select")').first()).first()
  ).toBeVisible();

  // Screenshot evidence
  await page.screenshot({ path: 'test-results/PW-003-navigation-crop-webp.png', fullPage: true });

});
