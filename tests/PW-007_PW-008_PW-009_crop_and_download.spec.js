// tests/PW-007_PW-008_PW-009_crop_and_download.spec.js
// ─────────────────────────────────────────────────────────────────────────────
// Test Case IDs : PW-007, PW-008, PW-009
// Feature       : Crop Feature — Apply Crop & Download
// Test Type     : Playwright Automation — Functional (Positive)
// Designed By   : Prasadi Dewmini
// Date          : 29 May 2026
// ─────────────────────────────────────────────────────────────────────────────

const { test, expect } = require('@playwright/test');
const path = require('path');

// ─── PW-007: Upload PNG, apply crop, assert Download button appears ───────────
test('PW-007: Upload PNG image, apply crop, and assert download option becomes available', async ({ page }) => {

  // Step 1: Navigate to Crop PNG page
  await page.goto('https://www.pixelssuite.com/');
  await page.click('text=Crop');
  await page.click('text=Crop PNG');
  await expect(page).toHaveURL(/crop/i);

  // Step 2: Upload valid PNG
  const fileInput = page.locator('input[type="file"]').first();
  const filePath = path.join(__dirname, '../test-data/valid-image.png');
  await fileInput.setInputFiles(filePath);

  // Step 3: Wait for editor to load
  await page.waitForTimeout(3000);

  // Step 4: Look for and click the Crop / Apply button
  const cropBtn = page.locator(
    'button:has-text("Crop"), button:has-text("Apply"), button:has-text("Crop Image"), [class*="crop-btn"]'
  ).first();

  const cropBtnVisible = await cropBtn.isVisible().catch(() => false);
  if (cropBtnVisible) {
    await cropBtn.click();
    await page.waitForTimeout(3000);
  }

  // Step 5: Assert Download button becomes visible
  const downloadBtn = page.locator(
    'a[download], button:has-text("Download"), a:has-text("Download"), [class*="download"]'
  ).first();
  await expect(downloadBtn).toBeVisible({ timeout: 15000 });

  // Step 6: Screenshot of result state as evidence
  await page.screenshot({ path: 'test-results/PW-007-png-crop-download-btn.png', fullPage: true });

});

// ─── PW-008: Upload JPG, apply crop, assert Download button appears ───────────
test('PW-008: Upload JPG image, apply crop, and assert download option becomes available', async ({ page }) => {

  // Step 1: Navigate to Crop JPG page
  await page.goto('https://www.pixelssuite.com/');
  await page.click('text=Crop');
  await page.click('text=Crop JPG');
  await expect(page).toHaveURL(/crop/i);

  // Step 2: Upload valid JPG
  const fileInput = page.locator('input[type="file"]').first();
  const filePath = path.join(__dirname, '../test-data/valid-image.jpg');
  await fileInput.setInputFiles(filePath);

  // Step 3: Wait for editor to load
  await page.waitForTimeout(3000);

  // Step 4: Click Crop button if visible
  const cropBtn = page.locator(
    'button:has-text("Crop"), button:has-text("Apply"), [class*="crop-btn"]'
  ).first();
  const cropBtnVisible = await cropBtn.isVisible().catch(() => false);
  if (cropBtnVisible) {
    await cropBtn.click();
    await page.waitForTimeout(3000);
  }

  // Step 5: Assert Download button appears
  const downloadBtn = page.locator(
    'a[download], button:has-text("Download"), a:has-text("Download"), [class*="download"]'
  ).first();
  await expect(downloadBtn).toBeVisible({ timeout: 15000 });

  // Step 6: Screenshot evidence
  await page.screenshot({ path: 'test-results/PW-008-jpg-crop-download-btn.png', fullPage: true });

});

// ─── PW-009: Upload WEBP, apply crop, assert Download button appears ──────────
test('PW-009: Upload WEBP image, apply crop, and assert download option becomes available', async ({ page }) => {

  // Step 1: Navigate to Crop WEBP page
  await page.goto('https://www.pixelssuite.com/');
  await page.click('text=Crop');
  await page.click('text=Crop WEBP');
  await expect(page).toHaveURL(/crop/i);

  // Step 2: Upload valid WEBP
  const fileInput = page.locator('input[type="file"]').first();
  const filePath = path.join(__dirname, '../test-data/valid-image.webp');
  await fileInput.setInputFiles(filePath);

  // Step 3: Wait for editor to load
  await page.waitForTimeout(3000);

  // Step 4: Click Crop button if visible
  const cropBtn = page.locator(
    'button:has-text("Crop"), button:has-text("Apply"), [class*="crop-btn"]'
  ).first();
  const cropBtnVisible = await cropBtn.isVisible().catch(() => false);
  if (cropBtnVisible) {
    await cropBtn.click();
    await page.waitForTimeout(3000);
  }

  // Step 5: Assert Download button appears
  const downloadBtn = page.locator(
    'a[download], button:has-text("Download"), a:has-text("Download"), [class*="download"]'
  ).first();
  await expect(downloadBtn).toBeVisible({ timeout: 15000 });

  // Step 6: Screenshot evidence
  await page.screenshot({ path: 'test-results/PW-009-webp-crop-download-btn.png', fullPage: true });

});
