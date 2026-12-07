const assert = require('node:assert/strict');
const { resolve } = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright');

const url = pathToFileURL(resolve('index.html')).href;

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME_BIN || undefined });
  try {
    const context = await browser.newContext({
      viewport: { width: 393, height: 852 },
      isMobile: true,
      hasTouch: true,
      offline: true
    });
    await context.addInitScript(() => {
      localStorage.setItem('gg-theme', 'dark');
      localStorage.setItem('gg-ck', 'yes');
      sessionStorage.setItem('gg-bridal-crown-popup-seen', '1');
    });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    page.setDefaultTimeout(7000);
    await page.goto(url);
    await page.locator('#brand-loader').waitFor({ state: 'hidden' });
    assert.equal(await page.locator('html').getAttribute('data-theme'), 'dark');
    await page.locator('#cwb').tap();
    assert.equal(await page.locator('#cwb').getAttribute('aria-expanded'), 'true');
    assert(await page.locator('#cwp').isVisible());
    assert.equal(
      await page.locator('#cwp').evaluate(element => getComputedStyle(element).backgroundColor),
      'rgb(32, 27, 35)'
    );
    await page.locator('#cwb').tap();
    await page.locator('#bM').tap();
    assert.equal(await page.locator('#dMB a[href="#/gallery"]').count(), 1);
    assert.equal(await page.locator('#dMB a[href="#/contact#cF"]').count(), 1);
    await page.locator('#dMB a[href="#/gallery"]').tap();
    assert.match(page.url(), /#\/gallery$/);
    assert.deepEqual(errors, []);
    console.log('Mobile dark WhatsApp panel and integrated salon navigation passed.');
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
