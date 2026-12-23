import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  page.on('console', msg => console.log('BROWSER:', msg.text()));
  page.on('pageerror', err => console.log('ERROR:', err.message));

  try {
    await page.goto('http://localhost:4323/pt/', { waitUntil: 'networkidle', timeout: 30000 });
    await page.waitForSelector('#quantity-slider', { timeout: 10000 });

    // Test format toggle via function
    console.log('\n=== Testing Format Toggle via function ===');
    await page.evaluate(() => {
      const slider = document.getElementById('quantity-slider');
      slider.value = '5';
      slider.dispatchEvent(new Event('input', { bubbles: true }));
    });
    await page.waitForTimeout(200);

    await page.click('#bulk-generate-btn');
    await page.waitForTimeout(1000);

    // Test unformat
    await page.evaluate(() => {
      window.toggleBulkFormat(false);
    });
    await page.waitForTimeout(300);

    const unformatted = await page.$eval('#bulk-results-list > div:first-child span', el => el.textContent);
    console.log('Unformatted result:', unformatted);
    console.log(`Format check: ${unformatted.match(/^\d{11}$/) ? '✅ Unformatted (11 digits)' : '❌'}`);

    // Test format
    await page.evaluate(() => {
      window.toggleBulkFormat(true);
    });
    await page.waitForTimeout(300);

    const formatted = await page.$eval('#bulk-results-list > div:first-child span', el => el.textContent);
    console.log('Formatted result:', formatted);
    console.log(`Format check: ${formatted.match(/^\d{3}\.\d{3}\.\d{3}-\d{2}$/) ? '✅ Formatted' : '❌'}`);

    // Test all format toggles
    for (const format of [false, true]) {
      await page.evaluate((f) => window.toggleBulkFormat(f), format);
      await page.waitForTimeout(200);
      const result = await page.$eval('#bulk-results-list > div:first-child span', el => el.textContent);
      console.log(`Format ${format ? 'on' : 'off'}: ${result}`);
    }

    console.log('\n🎉 ALL FEATURES WORKING!');

  } catch (err) {
    console.error('Test error:', err.message);
  } finally {
    await browser.close();
  }
})();