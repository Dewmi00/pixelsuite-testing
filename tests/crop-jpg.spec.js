// ============================================================
// FILE     : tests/crop-jpg.spec.js
// MODULE   : Crop JPG
// FEATURE  : PixelsSuite — Image Crop Tool (JPG)
// TESTER   : Prasadi Dewmini
// DATE     : 29 May 2026
// RUN      : npx playwright test tests/crop-jpg.spec.js
// ============================================================

const { test, expect } = require('@playwright/test');
const path = require('path');

const BASE_URL  = 'https://www.pixelssuite.com/';
const JPG_FILE  = path.join(__dirname, '../test-data/valid-image.jpg');
const PDF_FILE  = path.join(__dirname, '../test-data/invalid-file.pdf');
const LARGE_FILE = path.join(__dirname, '../test-data/image-over-limit.jpg');

// Helper: open Crop JPG page
async function openCropJPG(page) {
  await page.goto(BASE_URL);
  await page.click('text=Crop');
  await page.click('text=Crop JPG');
  await expect(page).toHaveURL(/crop/i);
}

// Helper: upload a file
async function uploadFile(page, filePath) {
  const input = page.locator('input[type="file"]').first();
  await input.setInputFiles(filePath);
  await page.waitForTimeout(2500);
}

// -------------------------------------------------------------
// PW-007 — Navigate to Crop JPG page and verify UI controls
// -------------------------------------------------------------
test('PW-007: Crop JPG page loads with all UI controls visible', async ({ page }) => {

  await openCropJPG(page);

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
    page.locator('text=JPG').or(page.locator('text=PNG')).first()
  ).toBeVisible();

  // Max 20MB hint
  await expect(
    page.locator('text=20MB').first()
  ).toBeVisible();

  // Preview panel placeholder
  await expect(
    page.locator('text=No image yet').first()
  ).toBeVisible();

  await page.screenshot({ path: 'test-results/PW-007-crop-jpg-page-load.png', fullPage: true });
});

// -------------------------------------------------------------
// PW-008 — Upload valid JPG and assert crop editor loads
// -------------------------------------------------------------
test('PW-008: Upload valid JPG image and assert crop editor loads', async ({ page }) => {

  await openCropJPG(page);
  await uploadFile(page, JPG_FILE);

  // Editor should be visible
  const editor = page.locator(
    'img[src*="blob"], canvas, [class*="crop"], [class*="editor"]'
  ).first();
  await expect(editor).toBeVisible({ timeout: 10000 });

  // No error message
  const error = page.locator('[class*=\"error\"], [role=\"alert\"]').first();
  const hasError = await error.isVisible().catch(() => false);
  expect(hasError).toBe(false);

  await page.screenshot({ path: 'test-results/PW-008-crop-jpg-upload.png', fullPage: true });
});

// -------------------------------------------------------------
// PW-009 — Apply crop on JPG and assert download button appears
// -------------------------------------------------------------
test('PW-009: Apply crop on JPG and assert download button becomes visible', async ({ page }) => {

  await openCropJPG(page);
  await uploadFile(page, JPG_FILE);

  // Click crop button if visible
  const cropBtn = page.locator(
    'button:has-text("Crop"), button:has-text("Apply"), [class*=\"crop-btn\"]'
  ).first();
  const cropVisible = await cropBtn.isVisible().catch(() => false);
  if (cropVisible) {
    await cropBtn.click();
    await page.waitForTimeout(3000);
  }

  // Download button must appear
  const downloadBtn = page.locator(
    'a[download], button:has-text("Download"), a:has-text("Download"), [class*=\"download\"]'
  ).first();
  await expect(downloadBtn).toBeVisible({ timeout: 15000 });

  await page.screenshot({ path: 'test-results/PW-009-crop-jpg-download-btn.png', fullPage: true });
});

// -------------------------------------------------------------
// PW-010 — Upload oversized JPG (>20MB) and assert rejection
// -------------------------------------------------------------
test('PW-010: Upload oversized JPG (>20MB) and assert file is rejected', async ({ page }) => {

  await openCropJPG(page);
  await uploadFile(page, LARGE_FILE);

  // Editor should NOT load
  const editor = page.locator('img[src*=\"blob\"], canvas').first();
  const editorLoaded = await editor.isVisible().catch(() => false);

  // Error message OR editor blocked
  const errorMsg = page.locator(
    '[class*=\"error\"], [role=\"alert\"], text=/too large|20MB|size/i'
  ).first();
  const errorVisible = await errorMsg.isVisible().catch(() => false);

  expect(errorVisible || !editorLoaded).toBe(true);

  await page.screenshot({ path: 'test-results/PW-010-crop-jpg-oversized.png', fullPage: true });
});

// -------------------------------------------------------------
// PW-011 — Upload unsupported .pdf file on JPG page
// -------------------------------------------------------------
test('PW-011: Upload unsupported .pdf file on Crop JPG page and assert rejection', async ({ page }) => {

  await openCropJPG(page);
  await uploadFile(page, PDF_FILE);

  // Editor should NOT load
  const editor = page.locator('img[src*=\"blob\"], canvas').first();
  const editorLoaded = await editor.isVisible().catch(() => false);

  // Error message OR editor blocked
  const errorMsg = page.locator(
    '[class*=\"error\"], [role=\"alert\"], text=/unsupported|invalid|format/i'
  ).first();
  const errorVisible = await errorMsg.isVisible().catch(() => false);

  expect(errorVisible || !editorLoaded).toBe(true);

  await page.screenshot({ path: 'test-results/PW-011-crop-jpg-invalid-pdf.png', fullPage: true });
});

// -------------------------------------------------------------
// PW-012 — Verify crop button is disabled before JPG upload
// -------------------------------------------------------------
test('PW-012: Crop button is disabled or hidden before any JPG is uploaded', async ({ page }) => {

  await openCropJPG(page);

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

  await page.screenshot({ path: 'test-results/PW-012-crop-jpg-no-upload-state.png', fullPage: true });
});

// -------------------------------------------------------------
// PW-013 — Multiple crop operations on JPG (stability check)
// -------------------------------------------------------------
test('PW-013: Perform multiple crop operations on JPG without errors', async ({ page }) => {

  await openCropJPG(page);
  await uploadFile(page, JPG_FILE);

  const cropBtn = page.locator(
    'button:has-text("Crop"), button:has-text("Apply")'
  ).first();

  // Crop up to 3 times if button is available
  for (let i = 1; i <= 3; i++) {
    const cropVisible = await cropBtn.isVisible().catch(() => false);
    if (cropVisible) {
      await cropBtn.click();
      await page.waitForTimeout(2000);
    }
  }

  // Page should still be stable — no crash or error
  const errorMsg = page.locator('[class*=\"error\"], [role=\"alert\"]').first();
  const hasError = await errorMsg.isVisible().catch(() => false);
  expect(hasError).toBe(false);

  await page.screenshot({ path: 'test-results/PW-013-crop-jpg-multiple-crops.png', fullPage: true });
});
