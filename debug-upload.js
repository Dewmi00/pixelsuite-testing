const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();
  const base = 'https://www.pixelssuite.com/';
  const tests = [
    { label: 'JPG', urlText: 'Crop JPG', file: path.join(__dirname, 'test-data', 'image-over-limit.jpg') },
    { label: 'PNG', urlText: 'Crop PNG', file: path.join(__dirname, 'test-data', 'image-over-limit.png') },
    { label: 'WEBP', urlText: 'Crop WEBP', file: path.join(__dirname, 'test-data', 'image-over-limit.webp') },
  ];
  for (const t of tests) {
    console.log('---', t.label, t.file);
    await page.goto(base);
    await page.click('text=Crop');
    await page.click(`text=${t.urlText}`);
    await page.waitForTimeout(2500);
    await page.setInputFiles('input[type=file]', t.file);
    await page.waitForTimeout(8000);
    const editorVisible = await page.locator('img[src*="blob"], canvas').first().isVisible().catch(() => false);
    const errorVisible = await page.locator('[class*="error"], [role="alert"], text=/too large|20MB|size|unsupported|invalid/i').first().isVisible().catch(() => false);
    console.log('editorVisible=', editorVisible, 'errorVisible=', errorVisible);
    const bodyText = await page.locator('body').innerText();
    const snippet = bodyText.match(/(.{0,200}20MB.{0,200})|(.{0,200}too large.{0,200})|(.{0,200}unsupported.{0,200})|(.{0,200}invalid.{0,200})|(.{0,200}blob.{0,200})/gi);
    console.log('snippet=', snippet ? snippet.join(' | ') : 'none');
  }
  await browser.close();
})();
