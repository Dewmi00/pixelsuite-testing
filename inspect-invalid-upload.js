const { chromium } = require('@playwright/test');
const path = require('path');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('https://www.pixelssuite.com/');
  await page.click('text=Crop');
  await page.click('text=Crop WEBP');
  console.log('URL', page.url());
  const fileInput = page.locator('input[type=file]').first();
  console.log('fileInputs', await fileInput.count());
  if (await fileInput.count() > 0) {
    console.log('visible', await fileInput.isVisible().catch(() => false));
    const handle = await fileInput.elementHandle();
    console.log('handle', !!handle);
    if (handle) {
      console.log('pointer-events', await page.evaluate(el => window.getComputedStyle(el).pointerEvents, handle));
      console.log('opacity', await page.evaluate(el => window.getComputedStyle(el).opacity, handle));
    }
  }
  const errorMsg = page.locator('[class*="error"], [class*="alert"], [role="alert"]');
  const errorText = page.locator('text=/unsupported|invalid|format|not supported/i');
  console.log('error count', await errorMsg.count(), 'visible', await errorMsg.first().isVisible().catch(() => false), 'text count', await errorText.count(), 'text visible', await errorText.first().isVisible().catch(() => false));
  const filePath = path.join(__dirname, 'test-data', 'invalid-file.gif');
  console.log('filePath', filePath);
  await fileInput.setInputFiles(filePath);
  await page.waitForTimeout(3000);
  console.log('after upload noImage', await page.locator('text=No image yet').count(), await page.locator('text=No image yet').isVisible().catch(() => false));
  console.log('after upload select', await page.locator('text=Select an image to crop').count(), await page.locator('text=Select an image to crop').isVisible().catch(() => false));
  console.log('after upload errorCount', await page.locator('[class*="error"], [class*="alert"], [role="alert"]').count(), await errorMsg.first().isVisible().catch(() => false));
  console.log('after upload errorTextCount', await page.locator('text=/unsupported|invalid|format|not supported/i').count(), await errorText.first().isVisible().catch(() => false));
  await browser.close();
})();
