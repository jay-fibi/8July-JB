/**
 * Complete Browser Automation Demo
 * Demonstrates all 5 required steps
 */

const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');
const http = require('http');

const consoleMessages = [];

// Simple HTTP server
function startServer() {
  const server = http.createServer((req, res) => {
    if (req.url === '/' || req.url === '/test') {
      const htmlPath = path.join(__dirname, 'test-page-simple.html');
      const html = fs.readFileSync(htmlPath, 'utf8');
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(html);
    } else {
      res.writeHead(404);
      res.end('Not found');
    }
  });
  
  return new Promise((resolve) => {
    server.listen(3000, () => {
      console.log('✓ HTTP Server started on http://localhost:3000\n');
      resolve(server);
    });
  });
}

(async () => {
  let browser, server;
  
  try {
    console.log('\n' + '='.repeat(70));
    console.log('  🤖 BROWSER AUTOMATION - CONSOLE OUTPUT DEMONSTRATION');
    console.log('='.repeat(70) + '\n');
    
    server = await startServer();
    
    // STEP 1
    console.log('📍 STEP 1: Launching browser and navigating to test page');
    console.log('-'.repeat(70));
    
    browser = await puppeteer.launch({ 
      headless: false, 
      defaultViewport: { width: 1280, height: 900 },
      args: ['--start-maximized']
    });
    
    const page = await browser.newPage();
    console.log('  ✓ Browser instance created');
    
    page.on('console', async (msg) => {
      const type = msg.type();
      const text = msg.text();
      const timestamp = new Date().toISOString();
      
      consoleMessages.push({ type, text, timestamp });
      
      const prefix = {
        log: '  [LOG]',
        info: '  [INFO]',
        warn: '  [WARN]',
        error: '  [ERROR]'
      }[type] || `  [${type.toUpperCase()}]`;
      
      console.log(`${prefix} ${text}`);
    });
    
    console.log('  ✓ Console listener attached');
    
    await page.goto('http://localhost:3000/test');
    await page.waitForSelector('h1');
    await new Promise(r => setTimeout(r, 1500));
    
    const title = await page.title();
    console.log(`  ✓ Page loaded: "${title}"`);
    console.log(`  ✓ Console messages captured: ${consoleMessages.length}`);
    console.log('');


    
    // STEP 2
    console.log('📍 STEP 2: Capturing initial screenshot');
    console.log('-'.repeat(70));
    await page.screenshot({ path: 'screenshot-initial.png', fullPage: true });
    console.log('  ✓ Screenshot saved: screenshot-initial.png\n');
    
    // STEP 3
    console.log('📍 STEP 3: Triggering JavaScript with console output');
    console.log('-'.repeat(70));
    await page.evaluate(() => document.getElementById('triggerBtn').click());
    await new Promise(r => setTimeout(r, 1000));
    console.log('  ✓ Trigger button clicked');
    
    await page.evaluate(() => document.getElementById('incrementBtn').click());
    await new Promise(r => setTimeout(r, 400));
    await page.evaluate(() => document.getElementById('incrementBtn').click());
    await new Promise(r => setTimeout(r, 400));
    
    await page.evaluate(() => document.getElementById('addItemBtn').click());
    await new Promise(r => setTimeout(r, 400));
    await page.evaluate(() => document.getElementById('addItemBtn').click());
    await new Promise(r => setTimeout(r, 800));
    console.log('  ✓ All interactions complete\n');
    
    // STEP 4
    console.log('📍 STEP 4: Capturing console output');
    console.log('-'.repeat(70));
    console.log(`  ✓ Total console messages captured: ${consoleMessages.length}`);
    
    fs.writeFileSync('console-output.json', JSON.stringify(consoleMessages, null, 2));
    console.log('  ✓ Console output saved: console-output.json\n');
    
    // STEP 5
    console.log('📍 STEP 5: Capturing final screenshot after changes');
    console.log('-'.repeat(70));
    await page.screenshot({ path: 'screenshot-final.png', fullPage: true });
    console.log('  ✓ Screenshot saved: screenshot-final.png');
    
    const itemCount = await page.$$eval('#itemList li', items => items.length);
    const counterValue = await page.$eval('#counterValue', el => el.textContent);
    console.log(`  ✓ Final State: ${itemCount} items, Counter: ${counterValue}\n');
    
    await new Promise(r => setTimeout(r, 3000));
    await browser.close();
    server.close();
    
    console.log('='.repeat(70));
    console.log('  ✅ ALL 5 STEPS COMPLETED SUCCESSFULLY!');
    console.log('='.repeat(70));
    console.log(`\n📁 Files: screenshot-initial.png, screenshot-final.png, console-output.json`);
    console.log(`📊 Total Console Messages: ${consoleMessages.length}\n`);
    
  } catch (error) {
    console.error('\n❌ ERROR:', error.message);
    if (browser) await browser.close();
    if (server) server.close();
    process.exit(1);
  }
})();

