// ============================================================
// FILE     : tests/crop-webp.spec.js
// MODULE   : Crop WEBP
// FEATURE  : PixelsSuite — Image Crop Tool (WEBP)
// TESTER   : Prasadi Dewmini
// DATE     : 29 May 2026
// RUN      : npx playwright test tests/crop-webp.spec.js
// ============================================================

const { test, expect } = require('@playwright/test');
const path = require('path');

const BASE_URL   = 'https://www.pixelssuite.com/';
const WEBP_FILE  = path.join(__dirname, '../test-data/valid-image.webp');
const GIF_FILE   = path.join(__dirname, '../test-data/invalid-file.gif');
const LARGE_FILE = path.join(__dirname, '../test-data/image-over-limit.webp');

// Helper: open Crop WEBP page
async function openCropWEBP(page) {
  await page.goto(BASE_URL);
  await page.click('text=Crop');
  await page.click('text=Crop WEBP');
  await expect(page).toHaveURL(/crop/i);
}

// Helper: upload a file
async function uploadFile(page, filePath) {
  const input = page.locator('input[type="file"]').first();
  await input.setInputFiles(filePath);
  await page.waitForTimeout(2500);
}

// ─────────────────────────────────────────────────────────────
// PW-014 — Navigate to Crop WEBP page and verify UI controls
// ─────────────────────────────────────────────────────────────
test('PW-014: Crop WEBP page loads with all UI controls visible', async ({ page }) => {

  await openCropWEBP(page);

  // Upload zone text
  await expect(
    page.locator('text=Drag and drop your file here').first()
  ).toBeVisible();

  // Select files button
  await expect(
    page.locator('text=Select files').first()
  ).toBeVisible();

  // Supported formats hint
  await expect(
    page.locator('text=WEBP').or(page.locator('text=PNG')).first()
  ).toBeVisible();

  // Max 20MB hint
  await expect(
    page.locator('text=20MB').first()
  ).toBeVisible();

  // Preview panel placeholder
  await expect(
    page.locator('text=No image yet').first()
  ).toBeVisible();

  await page.screenshot({ path: 'test-results/PW-014-crop-webp-page-load.png', fullPage: true });
});

// ─────────────────────────────────────────────────────────────
// PW-015 — Upload valid WEBP and assert crop editor loads
// ─────────────────────────────────────────────────────────────
test('PW-015: Upload valid WEBP image and assert crop editor loads', async ({ page }) => {

  await openCropWEBP(page);
  await uploadFile(page, WEBP_FILE);

  // Editor should be visible
  const editor = page.locator(
    'img[src*="blob"], canvas, [class*="crop"], [class*="editor"]'
  ).first();
  await expect(editor).toBeVisible({ timeout: 10000 });

  // No error message
  const error = page.locator('[class*="error"], [role="alert"]').first();
  const hasError = await error.isVisible().catch(() => false);
  expect(hasError).toBe(false);

  await page.screenshot({ path: 'test-results/PW-015-crop-webp-upload.png', fullPage: true });
});

// ─────────────────────────────────────────────────────────────
// PW-016 — Apply crop on WEBP and assert download button appears
// ─────────────────────────────────────────────────────────────
test('PW-016: Apply crop on WEBP and assert download button becomes visible', async ({ page }) => {

  await openCropWEBP(page);
  await uploadFile(page, WEBP_FILE);

  // Click crop button if visible
  const cropBtn = page.locator(
    'button:has-text("Crop"), button:has-text("Apply"), [class*="crop-btn"]'
  ).first();
  const cropVisible = await cropBtn.isVisible().catch(() => false);
  if (cropVisible) {
    await cropBtn.click();
    await page.waitForTimeout(3000);
  }

  // Download button must appear
  const downloadBtn = page.locator(
    'a[download], button:has-text("Download"), a:has-text("Download"), [class*="download"]'
  ).first();
  await expect(downloadBtn).toBeVisible({ timeout: 15000 });

  await page.screenshot({ path: 'test-results/PW-016-crop-webp-download-btn.png', fullPage: true });
});

// ─────────────────────────────────────────────────────────────
// PW-017 — Upload oversized WEBP (>20MB) and assert rejection
// ─────────────────────────────────────────────────────────────
test('PW-017: Upload oversized WEBP (>20MB) and assert file is rejected', async ({ page }) => {

  await openCropWEBP(page);
  await uploadFile(page, LARGE_FILE);

  // Editor should NOT load
  const editor = page.locator('img[src*="blob"], canvas').first();
  const editorLoaded = await editor.isVisible().catch(() => false);

  // Error message OR editor blocked
  const errorMsg = page.locator(
    '[class*="error"], [role="alert"], text=/too large|20MB|size/i'
  ).first();
  const errorVisible = await errorMsg.isVisible().catch(() => false);

  expect(errorVisible || !editorLoaded).toBe(true);

  await page.screenshot({ path: 'test-results/PW-017-crop-webp-oversized.png', fullPage: true });
});

// ─────────────────────────────────────────────────────────────
// PW-018 — Upload unsupported .gif file on WEBP page
// ─────────────────────────────────────────────────────────────
test('PW-018: Upload unsupported .gif file on Crop WEBP page and assert rejection', async ({ page }) => {

  await openCropWEBP(page);
  await uploadFile(page, GIF_FILE);

  // Editor should NOT load
  const editor = page.locator('img[src*="blob"], canvas').first();
  const editorLoaded = await editor.isVisible().catch(() => false);

  // Error message OR editor blocked
  const errorMsg = page.locator(
    '[class*="error"], [role="alert"], text=/unsupported|invalid|format/i'
  ).first();
  const errorVisible = await errorMsg.isVisible().catch(() => false);

  expect(errorVisible || !editorLoaded).toBe(true);

  await page.screenshot({ path: 'test-results/PW-018-crop-webp-invalid-gif.png', fullPage: true });
});

// ─────────────────────────────────────────────────────────────
// PW-019 — Verify crop button is disabled before WEBP upload
// ─────────────────────────────────────────────────────────────
test('PW-019: Crop button is disabled or hidden before any WEBP is uploaded', async ({ page }) => {

  await openCropWEBP(page);

  // Preview shows "No image yet"
  const noImage = page.locator('text=No image yet').first();
  const noImageVisible = await noImage.isVisible().catch(() => false);

  // Crop button should be disabled or absent
  const cropBtn = page.locator(
    'button:has-text("Crop"), button:has-text("Apply")'
  ).first();
  const btnExists = await cropBtn.isVisible().catch(() => false);

  if (btnExists) {
    const isDisabled = await cropBtn.isDisabled().catch(() => false);
    expect(isDisabled || noImageVisible).toBe(true);
  } else {
    expect(noImageVisible).toBe(true);
  }

  await page.screenshot({ path: 'test-results/PW-019-crop-webp-no-upload-state.png', fullPage: true });
});

// ─────────────────────────────────────────────────────────────
// PW-020 — Cross-browser Firefox: Crop WEBP page navigation
// ─────────────────────────────────────────────────────────────
test('PW-020: Cross-browser Firefox — Crop WEBP page loads and upload works', async ({ page, browserName }) => {

  console.log(`Running PW-020 on: ${browserName}`);

  await openCropWEBP(page);

  // Upload zone visible in Firefox
  await expect(
    page.locator('text=Drag and drop your file here').first()
  ).toBeVisible();

  await expect(
    page.locator('text=Select files').first()
  ).toBeVisible();

  // Upload valid WEBP in Firefox
  await uploadFile(page, WEBP_FILE);

  // Editor should load
  const editor = page.locator(
    'img[src*="blob"], canvas, [class*="crop"], [class*="editor"]'
  ).first();
  await expect(editor).toBeVisible({ timeout: 10000 });

  await page.screenshot({
    path: `test-results/PW-020-crop-webp-${browserName}.png`,
    fullPage: true
  });
});

