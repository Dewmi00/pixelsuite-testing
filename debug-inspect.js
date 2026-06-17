const { chromium } = require('@playwright/test');
const path = require('path');
async function inspect(file) {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('https://www.pixelssuite.com/');
  await page.click('text=Crop');
  await page.click('text=Crop WEBP');
  const fileInput = page.locator('input[type=file]').first();
  await fileInput.setInputFiles(path.join(__dirname, 'test-data', file));
  await page.waitForTimeout(2000);
  const bodyText = await page.textContent('body');
  const errorPresent = /unsupported|invalid|format|not supported/i.test(bodyText);
  const noImage = await page.locator('text=No image yet').count();
  const canvas = await page.locator('canvas').count();
  const blobImg = await page.locator('img[src*=\"blob:\"]').count();
  console.log(file, {errorPresent, noImage, canvas, blobImg});
  await browser.close();
}
(async () => {
  await inspect('invalid-file.txt');
  await inspect('invalid-file.pdf');
  await inspect('invalid-file.gif');
})();
