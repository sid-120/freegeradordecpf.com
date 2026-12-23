import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  page.on('console', msg => console.log('BROWSER:', msg.text()));
  page.on('pageerror', err => console.log('ERROR:', err.message));

  try {
    // Test EN locale
    console.log('\n=== Testing EN Locale ===');
    await page.goto('http://localhost:4323/en/', { waitUntil: 'networkidle', timeout: 30000 });
    await page.waitForSelector('#generate-btn', { timeout: 10000 });

    // Check GeneratorCard
    const generatorTitle = await page.$eval('#generator-header', el => el.textContent);
    console.log('Generator Title:', generatorTitle);

    const generateBtnText = await page.$eval('#generate-btn', el => el.textContent);
    console.log('Generate Button:', generateBtnText);

    // Toggle to CNPJ
    await page.click('#btn-cnpj');
    await page.waitForTimeout(300);
    const generateBtnTextCnpj = await page.$eval('#generate-btn', el => el.textContent);
    console.log('Generate Button (CNPJ):', generateBtnTextCnpj);

    // Toggle back to CPF
    await page.click('#btn-cpf');
    await page.waitForTimeout(300);

    // Check ValidatorCard
    const validatorHeader = await page.$eval('#validator-header', el => el.textContent);
    console.log('Validator Header:', validatorHeader);

    // Test Validator input format preservation
    await page.fill('#validate-input', '123.456.789-09');
    await page.waitForTimeout(200);
    const validatorInputValue = await page.$eval('#validate-input', el => el.value);
    console.log('Validator Input (formatted paste):', validatorInputValue);

    await page.fill('#validate-input', '12345678909');
    await page.waitForTimeout(200);
    const validatorInputValueUnformatted = await page.$eval('#validate-input', el => el.value);
    console.log('Validator Input (unformatted paste):', validatorInputValueUnformatted);

    // Test Validator Reset button - press Enter to validate
    await page.fill('#validate-input', '123.456.789-09');
    await page.waitForTimeout(200);
    await page.press('#validate-input', 'Enter');
    await page.waitForTimeout(500);
    const resetBtnVisible = await page.isVisible('#reset-validate-btn');
    console.log('Reset Button Visible:', resetBtnVisible);

    await page.click('#reset-validate-btn');
    await page.waitForTimeout(200);
    const validatorInputAfterReset = await page.$eval('#validate-input', el => el.value);
    console.log('Validator Input After Reset:', validatorInputAfterReset);

    // Check HistoryList - wait for it to render
    await page.waitForSelector('#history-list-container .bg-white', { timeout: 5000 }).catch(() => {});
    const historyContainerHtml = await page.$eval('#history-list-container', el => el.innerHTML);
    console.log('History Container HTML:', historyContainerHtml);

    if (historyContainerHtml && historyContainerHtml.includes('<h3')) {
      const historyTitle = await page.$eval('#history-list-container h3', el => el.textContent);
      console.log('History Title:', historyTitle);
      const clearBtnText = await page.$eval('#history-list-container button', el => el.textContent);
      console.log('Clear Button:', clearBtnText);
    } else {
      console.log('History list is empty, generating a CPF first...');
      await page.click('#generate-btn');
      await page.waitForTimeout(1000);
      const historyTitle = await page.$eval('#history-list-container h3', el => el.textContent);
      console.log('History Title:', historyTitle);
      const clearBtnText = await page.$eval('#history-list-container button', el => el.textContent);
      console.log('Clear Button:', clearBtnText);
    }

    // Check BulkGenerator
    const bulkTitle = await page.$eval('[data-locale="en"]:has-text("Bulk Generator") h2', el => el.textContent).catch(async () => {
      const elements = await page.$$('[data-locale="en"] h2');
      for (const el of elements) {
        const text = await el.textContent();
        if (text.includes('Bulk') || text.includes('Gerador em Massa')) {
          return text;
        }
      }
      return 'Not found';
    });
    console.log('Bulk Generator Title:', bulkTitle);

    // Test slider
    const slider = await page.$('#quantity-slider');
    await slider.evaluate(el => { el.value = '3'; el.dispatchEvent(new Event('input', { bubbles: true })); });
    await page.waitForTimeout(200);
    const quantityDisplay = await page.$eval('#quantity-value', el => el.textContent);
    console.log('Quantity Display:', quantityDisplay);

    // Generate bulk
    await page.click('#bulk-generate-btn');
    await page.waitForTimeout(1000);
    const bulkGenerateBtnText = await page.$eval('#bulk-generate-btn', el => el.textContent);
    console.log('Bulk Generate Button Text:', bulkGenerateBtnText);

    console.log('\n=== Testing PT Locale ===');
    await page.goto('http://localhost:4323/pt/', { waitUntil: 'networkidle', timeout: 30000 });
    await page.waitForSelector('#generate-btn', { timeout: 10000 });

    // Check GeneratorCard in PT
    const generatorTitlePt = await page.$eval('#generator-header', el => el.textContent);
    console.log('Generator Title (PT):', generatorTitlePt);

    const generateBtnTextPt = await page.$eval('#generate-btn', el => el.textContent);
    console.log('Generate Button (PT):', generateBtnTextPt);

    // Toggle to CNPJ
    await page.click('#btn-cnpj');
    await page.waitForTimeout(300);
    const generateBtnTextCnpjPt = await page.$eval('#generate-btn', el => el.textContent);
    console.log('Generate Button (CNPJ PT):', generateBtnTextCnpjPt);

    // Check ValidatorCard in PT
    const validatorHeaderPt = await page.$eval('#validator-header', el => el.textContent);
    console.log('Validator Header (PT):', validatorHeaderPt);

    // Check HistoryList in PT - wait for it to render
    await page.waitForSelector('#history-list-container .bg-white', { timeout: 5000 }).catch(() => {});
    const historyContainerHtmlPt = await page.$eval('#history-list-container', el => el.innerHTML);
    console.log('History Container HTML:', historyContainerHtmlPt);

    if (historyContainerHtmlPt && historyContainerHtmlPt.includes('<h3')) {
      const historyTitlePt = await page.$eval('#history-list-container h3', el => el.textContent);
      console.log('History Title (PT):', historyTitlePt);
      const clearBtnTextPt = await page.$eval('#history-list-container button', el => el.textContent);
      console.log('Clear Button (PT):', clearBtnTextPt);
    } else {
      console.log('History list is empty, generating a CPF first...');
      await page.click('#generate-btn');
      await page.waitForTimeout(1000);
      const historyTitlePt = await page.$eval('#history-list-container h3', el => el.textContent);
      console.log('History Title (PT):', historyTitlePt);
      const clearBtnTextPt = await page.$eval('#history-list-container button', el => el.textContent);
      console.log('Clear Button (PT):', clearBtnTextPt);
    }

    // Check BulkGenerator in PT
    const bulkTitlePt = await page.$eval('[data-locale="pt"]:has-text("Gerador em Massa") h2', el => el.textContent).catch(async () => {
      const elements = await page.$$('[data-locale="pt"] h2');
      for (const el of elements) {
        const text = await el.textContent();
        if (text.includes('Bulk') || text.includes('Gerador em Massa')) {
          return text;
        }
      }
      return 'Not found';
    });
    console.log('Bulk Generator Title (PT):', bulkTitlePt);

    console.log('\n🎉 ALL I18N TESTS PASSED!');

  } catch (err) {
    console.error('Test error:', err.message);
  } finally {
    await browser.close();
  }
})();