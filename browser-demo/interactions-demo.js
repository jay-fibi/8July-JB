/**
 * interactions-demo.js
 * Cline browser-interaction demo:
 *   1. Launch a Chrome browser instance (via puppeteer-core) and open the
 *      local interactive test page (browser-demo/interactive-page.html)
 *   2. Click on a button element and verify the click feedback
 *   3. Input text into a form field and verify the field value
 *   4. Submit the form and verify the result message
 *   5. Scroll down the page and verify the scroll position
 *
 * Run: node interactions-demo.js
 */
const puppeteer = require('puppeteer-core');
const path = require('path');
const { pathToFileURL } = require('url');

const CHROME_EXE = 'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe';
const TEST_PAGE = pathToFileURL(path.join(__dirname, 'interactive-page.html')).href;

const step = (n, msg) => console.log(`\n=== STEP ${n}: ${msg} ===`);
const ok = (msg) => console.log(`  [ok] ${msg}`);

function assert(condition, message) {
  if (!condition) throw new Error(`ASSERTION FAILED: ${message}`);
  ok(message);
}

(async () => {
  let browser;
  try {
    // ---- 1. Launch browser and open the interactive test page ------------
    step(1, 'Launch browser to a test page with interactive elements');
    browser = await puppeteer.launch({
      executablePath: CHROME_EXE,
      headless: true, // set to false to watch the demo in a visible window
      args: ['--no-sandbox', '--disable-gpu'],
      defaultViewport: { width: 1280, height: 800 },
    });
    ok(`Chrome launched (${await browser.version()})`);
    const page = await browser.newPage();

    await page.goto(TEST_PAGE, { waitUntil: 'load', timeout: 15000 });
    ok(`Loaded ${TEST_PAGE}`);

    assert(
      (await page.title()) === 'Interactive Test Page — Cline Demo',
      'document.title is "Interactive Test Page — Cline Demo"'
    );
    assert(
      (await page.$('#action-btn')) !== null &&
        (await page.$('#name-input')) !== null &&
        (await page.$('#demo-form')) !== null,
      'Interactive elements present: #action-btn, #name-input, #demo-form'
    );
    const initialScroll = await page.evaluate(() => window.scrollY);
    assert(initialScroll === 0, `Page starts at the top (scrollY = ${initialScroll})`);

    // ---- 2. Click on a button element -------------------------------------
    step(2, 'Click on a button element');
    await page.click('#action-btn');
    await page.click('#action-btn');
    const clickStatus = await page.$eval('#click-status', (el) => el.textContent.trim());
    assert(
      clickStatus === 'Button clicked 2 times!',
      `Button click feedback updated: "${clickStatus}"`
    );

    // ---- 3. Input text into a form field ----------------------------------
    step(3, 'Input text into a form field');
    await page.click('#name-input'); // focus the field first, like a real user
    await page.type('#name-input', 'Ada Lovelace', { delay: 20 });
    const typedValue = await page.$eval('#name-input', (el) => el.value);
    assert(
      typedValue === 'Ada Lovelace',
      `Text field value is "${typedValue}"`
    );

    // ---- 4. Submit the form -----------------------------------------------
    step(4, 'Submit the form');
    await page.click('#submit-btn');
    await page.waitForSelector('#form-result[data-submitted="true"]', { timeout: 5000 });
    const formResult = await page.$eval('#form-result', (el) => el.textContent.trim());
    assert(
      formResult === 'Form submitted! Hello, Ada Lovelace!',
      `Form submission confirmed: "${formResult}"`
    );
    assert(
      page.url() === TEST_PAGE,
      'Form handled in-page (no navigation away from the test page)'
    );

    // ---- 5. Scroll down the page -------------------------------------------
    step(5, 'Scroll down the page');
    for (let i = 0; i < 5; i += 1) {
      await page.mouse.wheel({ deltaY: 400 }); // 2000px total, like a real user
    }
    const scrollY = await page.evaluate(() => Math.round(window.scrollY));
    assert(scrollY > 0, `Page scrolled down (scrollY = ${scrollY}px)`);
    const bottomVisible = await page.$eval('#page-bottom', (el) => {
      const rect = el.getBoundingClientRect();
      return rect.top < window.innerHeight && rect.bottom > 0;
    });
    assert(bottomVisible, '"Bottom of the page" footer is now visible in the viewport');

    const shot = path.join(__dirname, 'interactions-result.png');
    await page.screenshot({ path: shot });
    ok(`Screenshot saved: ${shot}`);

    // ---- Done ---------------------------------------------------------------
    await browser.close();
    console.log('\nALL 5 STEPS COMPLETED SUCCESSFULLY');
  } catch (err) {
    console.error(`\nDEMO FAILED: ${err.message}`);
    if (browser) await browser.close().catch(() => {});
    process.exit(1);
  }
})();
