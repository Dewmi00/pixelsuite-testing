// ============================================================
// FILE     : tests/crop-png.spec.js
// MODULE   : Crop PNG
// FEATURE  : PixelsSuite — Image Crop Tool (PNG)
// TESTER   : Prasadi Dewmini
// DATE     : 29 May 2026
// RUN      : npx playwright test tests/crop-png.spec.js
// ============================================================

const { test, expect } = require('@playwright/test');
const path = require('path');

const BASE_URL = 'https://www.pixelssuite.com/';
const PNG_FILE = path.join(__dirname, '../test-data/valid-image.png');
const TXT_FILE = path.join(__dirname, '../test-data/invalid-file.txt');
const LARGE_FILE = path.join(__dirname, '../test-data/image-over-limit.png');

// Helper: open Crop PNG page
async function openCropPNG(page) {
  await page.goto(BASE_URL);
  await page.click('text=Crop');
  await page.click('text=Crop PNG');
  await expect(page).toHaveURL(/crop/i);
}

// Helper: upload a file
async function uploadFile(page, filePath) {
  const input = page.locator('input[type="file"]').first();
  await input.setInputFiles(filePath);
  await page.waitForTimeout(2500);
}

// ─────────────────────────────────────────────────────────────
// PW-001 — Navigate to Crop PNG page and verify UI controls
// ─────────────────────────────────────────────────────────────
test('PW-001: Crop PNG page loads with all UI controls visible', async ({ page }) => {

  await openCropPNG(page);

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
    page.locator('text=PNG').first()
  ).toBeVisible();

  // Max 20MB hint
  await expect(
    page.locator('text=20MB').first()
  ).toBeVisible();

  // Preview panel
  await expect(
    page.locator('text=No image yet').first()
  ).toBeVisible();

  await page.screenshot({ path: 'test-results/PW-001-crop-png-page-load.png', fullPage: true });
});

// ─────────────────────────────────────────────────────────────
// PW-002 — Upload valid PNG via Select Files button
// ─────────────────────────────────────────────────────────────
test('PW-002: Upload valid PNG image and assert crop editor loads', async ({ page }) => {

  await openCropPNG(page);
  await uploadFile(page, PNG_FILE);

  // Editor or image should be visible
  const editor = page.locator(
    'img[src*="blob"], canvas, [class*="crop"], [class*="editor"]'
  ).first();
  await expect(editor).toBeVisible({ timeout: 10000 });

  // No error message
  const error = page.locator('[class*="error"], [role="alert"]').first();
  const hasError = await error.isVisible().catch(() => false);
  expect(hasError).toBe(false);

  await page.screenshot({ path: 'test-results/PW-002-crop-png-upload.png', fullPage: true });
});

// ─────────────────────────────────────────────────────────────
// PW-003 — Apply crop on PNG and assert download button appears
// ─────────────────────────────────────────────────────────────
test('PW-003: Apply crop on PNG and assert download button becomes visible', async ({ page }) => {

  await openCropPNG(page);
  await uploadFile(page, PNG_FILE);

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

  await page.screenshot({ path: 'test-results/PW-003-crop-png-download-btn.png', fullPage: true });
});

// ─────────────────────────────────────────────────────────────
// PW-004 — Upload oversized PNG (>20MB) and assert rejection
// ─────────────────────────────────────────────────────────────
test('PW-004: Upload oversized PNG (>20MB) and assert file is rejected', async ({ page }) => {

  await openCropPNG(page);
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

  await page.screenshot({ path: 'test-results/PW-004-crop-png-oversized.png', fullPage: true });
});

// ─────────────────────────────────────────────────────────────
// PW-005 — Upload unsupported .txt file on PNG page
// ─────────────────────────────────────────────────────────────
test('PW-005: Upload unsupported .txt file on Crop PNG page and assert rejection', async ({ page }) => {

  await openCropPNG(page);
  await uploadFile(page, TXT_FILE);

  // Editor should NOT load
  const editor = page.locator('img[src*="blob"], canvas').first();
  const editorLoaded = await editor.isVisible().catch(() => false);

  // Error message OR editor blocked
  const errorMsg = page.locator(
    '[class*="error"], [role="alert"], text=/unsupported|invalid|format/i'
  ).first();
  const errorVisible = await errorMsg.isVisible().catch(() => false);

  expect(errorVisible || !editorLoaded).toBe(true);

  await page.screenshot({ path: 'test-results/PW-005-crop-png-invalid-txt.png', fullPage: true });
});

// ─────────────────────────────────────────────────────────────
// PW-006 — Verify crop button is disabled before PNG upload
// ─────────────────────────────────────────────────────────────
test('PW-006: Crop button is disabled or hidden before any PNG is uploaded', async ({ page }) => {

  await openCropPNG(page);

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

  await page.screenshot({ path: 'test-results/PW-006-crop-png-no-upload-state.png', fullPage: true });
});
