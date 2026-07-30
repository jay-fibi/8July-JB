/**
 * console-demo.js
 * Cline console-capture demo:
 *   1. Launch a Chrome browser instance (via puppeteer-core) and open the
 *      local console test page (browser-demo/console-page.html), which logs
 *      to the console as soon as it loads
 *   2. Capture an initial screenshot of the page
 *   3. Trigger JavaScript (window.generateConsoleLogs) that produces
 *      console.log / console.info / console.warn / console.error output
 *   4. Capture the console output (collected via page.on('console')) and
 *      save it to console-output.txt
 *   5. Take another screenshot showing the page after its visible changes
 *
 * Run: node console-demo.js
 */
const puppeteer = require('puppeteer-core');
const path = require('path');
const fs = require('fs');
const { pathToFileURL } = require('url');

const CHROME_EXE = 'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe';
const TEST_PAGE = pathToFileURL(path.join(__dirname, 'console-page.html')).href;
const SHOT_INITIAL = path.join(__dirname, 'console-initial.png');
const SHOT_AFTER = path.join(__dirname, 'console-after-changes.png');
const CONSOLE_OUT = path.join(__dirname, 'console-output.txt');

const step = (n, msg) => console.log(`\n=== STEP ${n}: ${msg} ===`);
const ok = (msg) => console.log(`  [ok] ${msg}`);

function assert(condition, message) {
  if (!condition) throw new Error(`ASSERTION FAILED: ${message}`);
  ok(message);
}

(async () => {
  let browser;
  try {
    // ---- 1. Launch browser to a page with console output -------------------
    step(1, 'Launch browser to a page with console output');
    browser = await puppeteer.launch({
      executablePath: CHROME_EXE,
      headless: true, // set to false to watch the demo in a visible window
      args: ['--no-sandbox', '--disable-gpu'],
      defaultViewport: { width: 1280, height: 800 },
    });
    ok(`Chrome launched (${await browser.version()})`);
    const page = await browser.newPage();

    // Collect every console message from the very start (before navigation)
    const consoleMessages = [];
    page.on('console', (msg) => {
      consoleMessages.push({ type: msg.type(), text: msg.text() });
    });

    await page.goto(TEST_PAGE, { waitUntil: 'load', timeout: 15000 });
    ok(`Loaded ${TEST_PAGE}`);
    assert(
      (await page.title()) === 'Console Output Test Page — Cline Demo',
      'document.title is "Console Output Test Page — Cline Demo"'
    );
    // The page logs on load — give the console events a tick to arrive
    await new Promise((resolve) => setTimeout(resolve, 300));
    const loadLogs = consoleMessages.filter((m) => m.text.includes('Page loaded at'));
    assert(loadLogs.length === 1, `Page-load console output captured: "${loadLogs[0].text}"`);

    // ---- 2. Capture initial screenshot --------------------------------------
    step(2, 'Capture initial screenshot');
    await page.screenshot({ path: SHOT_INITIAL });
    ok(`Screenshot saved: ${SHOT_INITIAL}`);
    const statusBefore = await page.$eval('#log-status', (el) => el.textContent.trim());
    assert(statusBefore === 'No logs generated yet.', `Initial state: "${statusBefore}"`);

    // ---- 3. Trigger JavaScript that produces console logs -------------------
    step(3, 'Trigger JavaScript that produces console logs');
    const generated = await page.evaluate(() => window.generateConsoleLogs(5));
    ok(`window.generateConsoleLogs(5) executed in the page (total generated: ${generated})`);
    // Let console events + DOM updates settle
    await new Promise((resolve) => setTimeout(resolve, 300));

    // ---- 4. Capture console output ------------------------------------------
    step(4, 'Capture console output');
    const generatedLogs = consoleMessages.filter((m) => m.text.includes('message #'));
    assert(generatedLogs.length === 5, `Captured ${generatedLogs.length} generated console messages`);
    const typesSeen = new Set(generatedLogs.map((m) => m.type));
    assert(
      ['log', 'info', 'warn', 'error'].every((t) => typesSeen.has(t)),
      `All severities captured: ${[...typesSeen].join(', ')}`
    );

    console.log('\n  --- Captured console output ---');
    consoleMessages.forEach((m, i) => {
      console.log(`  ${String(i + 1).padStart(2, ' ')}. [${m.type.toUpperCase().padEnd(5, ' ')}] ${m.text}`);
    });
    console.log('  -------------------------------');

    const fileLines = consoleMessages
      .map((m, i) => `${String(i + 1).padStart(2, ' ')}. [${m.type.toUpperCase()}] ${m.text}`)
      .join('\r\n');
    fs.writeFileSync(CONSOLE_OUT, `Console output captured from ${TEST_PAGE}\r\n\r\n${fileLines}\r\n`);
    ok(`Console output saved: ${CONSOLE_OUT}`);

    // ---- 5. Take another screenshot after page changes ----------------------
    step(5, 'Take another screenshot after page changes');
    const statusAfter = await page.$eval('#log-status', (el) => el.textContent.trim());
    assert(
      statusAfter === 'Generated 5 console messages so far.',
      `Page status updated: "${statusAfter}"`
    );
    const mirrored = await page.$$eval('#log-list li', (items) => items.length);
    assert(mirrored === 5, `On-page mirror shows ${mirrored} log entries`);
    const bodyChanged = await page.evaluate(() => document.body.classList.contains('logs-generated'));
    assert(bodyChanged, 'Page background changed (body.logs-generated class applied)');

    await page.screenshot({ path: SHOT_AFTER });
    ok(`Screenshot saved: ${SHOT_AFTER}`);
    assert(
      fs.existsSync(SHOT_INITIAL) && fs.existsSync(SHOT_AFTER),
      'Both screenshots exist on disk (before / after)'
    );

    // ---- Done ----------------------------------------------------------------
    await browser.close();
    console.log('\nALL 5 STEPS COMPLETED SUCCESSFULLY');
  } catch (err) {
    console.error(`\nDEMO FAILED: ${err.message}`);
    if (browser) await browser.close().catch(() => {});
    process.exit(1);
  }
})();
