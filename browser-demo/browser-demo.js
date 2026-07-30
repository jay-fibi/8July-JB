/**
 * browser-demo.js
 * Cline browser-launch demo:
 *   1. Launch a Chrome browser instance (via puppeteer-core)
 *   2. Navigate to the local file 30Jul-JB/index.html
 *   3. Verify the page loaded (title, DOM, JS execution, CSS applied, interaction)
 *   4. Navigate to a second page (https://example.com, with local fallback)
 *   5. Close the browser
 *
 * Run: node browser-demo.js
 */
const puppeteer = require('puppeteer-core');
const path = require('path');
const { pathToFileURL } = require('url');

const CHROME_EXE = 'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe';
const PAGE_1 = pathToFileURL('C:\\Users\\Dell\\Desktop\\30Jul-JB\\index.html').href;
const PAGE_2_WEB = 'https://example.com';
const PAGE_2_LOCAL = pathToFileURL(path.join(__dirname, 'second-page.html')).href;

const step = (n, msg) => console.log(`\n=== STEP ${n}: ${msg} ===`);
const ok = (msg) => console.log(`  [ok] ${msg}`);

function assert(condition, message) {
  if (!condition) throw new Error(`ASSERTION FAILED: ${message}`);
  ok(message);
}

(async () => {
  let browser;
  try {
    // ---- 1. Launch browser instance -------------------------------------
    step(1, 'Launch browser instance');
    browser = await puppeteer.launch({
      executablePath: CHROME_EXE,
      headless: true, // set to false to watch the demo in a visible window
      args: ['--no-sandbox', '--disable-gpu'],
      defaultViewport: { width: 1280, height: 800 },
    });
    ok(`Chrome launched (${await browser.version()})`);
    const page = await browser.newPage();

    // ---- 2. Navigate to a local HTML file --------------------------------
    step(2, 'Navigate to local HTML file');
    await page.goto(PAGE_1, { waitUntil: 'load', timeout: 15000 });
    ok(`Loaded ${PAGE_1}`);

    // ---- 3. Verify page loading ------------------------------------------
    step(3, 'Verify page loading');
    assert(
      (await page.title()) === 'Cline Demo App',
      'document.title is "Cline Demo App"'
    );
    const h1 = await page.$eval('#app-title', (el) => el.textContent.trim());
    assert(h1 === 'Cline Demo App', `h1#app-title text is "${h1}"`);

    const greeting = await page.$eval('#greeting', (el) => el.textContent.trim());
    assert(
      /^Good (Morning|Afternoon|Evening)! Hello, friend! Welcome to the Cline demo\.$/.test(greeting),
      `JavaScript executed: greeting rendered as "${greeting}"`
    );

    const helpersLoaded = await page.evaluate(
      () => typeof window.AppHelpers === 'object' && window.AppHelpers !== null
    );
    assert(helpersLoaded, 'window.AppHelpers is defined (src/utils/helpers.js loaded)');

    const btnBg = await page.$eval('#greet-btn', (el) => getComputedStyle(el).backgroundColor);
    assert(btnBg === 'rgb(79, 70, 229)', `CSS applied: button background is ${btnBg}`);

    // Interaction proof: click the button and watch the greeting update
    await page.click('#greet-btn');
    const afterClick = await page.$eval('#greeting', (el) => el.textContent.trim());
    assert(afterClick.includes('You clicked 1 time!'), `Button click works: "${afterClick}"`);

    const shot1 = path.join(__dirname, 'page1-loaded.png');
    await page.screenshot({ path: shot1 });
    ok(`Screenshot saved: ${shot1}`);

    // ---- 4. Navigate to a second page (web-based, local fallback) --------
    step(4, 'Navigate to a second page');
    let secondUrl = PAGE_2_WEB;
    try {
      await page.goto(PAGE_2_WEB, { waitUntil: 'domcontentloaded', timeout: 15000 });
    } catch (err) {
      ok(`example.com unreachable (${err.message}) - falling back to local second page`);
      secondUrl = PAGE_2_LOCAL;
      await page.goto(PAGE_2_LOCAL, { waitUntil: 'load', timeout: 15000 });
    }
    ok(`Loaded ${secondUrl}`);

    const title2 = await page.title();
    const h1Second = await page.$eval('h1', (el) => el.textContent.trim());
    assert(h1Second.length > 0, `Second page loaded: title "${title2}", h1 "${h1Second}"`);

    const shot2 = path.join(__dirname, 'page2-loaded.png');
    await page.screenshot({ path: shot2 });
    ok(`Screenshot saved: ${shot2}`);

    // ---- 5. Close the browser --------------------------------------------
    step(5, 'Close the browser');
    await browser.close();
    const stillConnected =
      typeof browser.connected === 'boolean' ? browser.connected : browser.isConnected();
    assert(stillConnected === false, 'Browser closed (connection terminated)');

    console.log('\nALL 5 STEPS COMPLETED SUCCESSFULLY');
  } catch (err) {
    console.error(`\nDEMO FAILED: ${err.message}`);
    if (browser) await browser.close().catch(() => {});
    process.exit(1);
  }
})();
