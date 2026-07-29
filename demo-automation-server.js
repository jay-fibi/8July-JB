const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');
const http = require('http');

const logs = [];

// Create a simple HTTP server to serve the HTML file
const server = http.createServer((req, res) => {
  if (req.url === '/' || req.url === '/test-console-page.html') {
    const htmlPath = path.join(__dirname, 'test-page-simple.html');
    const html = fs.readFileSync(htmlPath, 'utf8');
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(html);
  } else {
    res.writeHead(404);
    res.end('Not found');
  }
});

(async () => {
  // Start HTTP server
  await new Promise((resolve) => {
    server.listen(3000, () => {
      console.log('HTTP Server started on http://localhost:3000');
      resolve();
    });
  });
  
  console.log('\nStep 1: Launching browser and navigating to page...');
  const browser = await puppeteer.launch({ 
    headless: false, 
    defaultViewport: { width: 1280, height: 800 } 
  });
  const page = await browser.newPage();
  
  // Setup console listener
  page.on('console', msg => {
    const entry = { type: msg.type(), text: msg.text(), time: new Date().toISOString() };
    logs.push(entry);
    console.log(`[Browser Console - ${msg.type().toUpperCase()}]: ${msg.text()}`);
  });
  
  await page.goto('http://localhost:3000/');
  await page.waitForSelector('h1');
  await new Promise(r => setTimeout(r, 1500));
  console.log('✓ Step 1 Complete: Browser launched and page loaded\n');
  
  console.log('Step 2: Capturing initial screenshot...');
  await page.screenshot({ path: 'screenshot-initial.png', fullPage: true });
  console.log('✓ Step 2 Complete: screenshot-initial.png saved\n');
  
  console.log('Step 3: Triggering JavaScript that produces console logs...');
  await page.evaluate(() => document.getElementById('triggerBtn').click());
  await new Promise(r => setTimeout(r, 800));
  await page.evaluate(() => document.getElementById('incrementBtn').click());
  await new Promise(r => setTimeout(r, 300));
  await page.evaluate(() => document.getElementById('incrementBtn').click());
  await new Promise(r => setTimeout(r, 300));
  await page.evaluate(() => document.getElementById('addItemBtn').click());
  await new Promise(r => setTimeout(r, 300));
  await page.evaluate(() => document.getElementById('addItemBtn').click());
  await new Promise(r => setTimeout(r, 800));
  console.log('✓ Step 3 Complete: All JavaScript triggers executed\n');
  
  console.log(`Step 4: Capturing console output...`);
  console.log(`✓ Total console messages captured: ${logs.length}`);
  fs.writeFileSync('console-output.json', JSON.stringify(logs, null, 2));
  console.log('✓ Step 4 Complete: console-output.json saved\n');
  
  console.log('Step 5: Capturing final screenshot after page changes...');
  await page.screenshot({ path: 'screenshot-final.png', fullPage: true });
  const itemCount = await page.$$eval('#itemList li', items => items.length);
  const counterValue = await page.$eval('#counterValue', el => el.textContent);
  console.log(`✓ Items added: ${itemCount}, Counter value: ${counterValue}`);
  console.log('✓ Step 5 Complete: screenshot-final.png saved\n');
  
  await new Promise(r => setTimeout(r, 2000));
  await browser.close();
  server.close();
  
  console.log('='.repeat(60));
  console.log('✅ ALL 5 STEPS COMPLETED SUCCESSFULLY!');
  console.log('='.repeat(60));
  console.log('\nGenerated files:');
  console.log('  1. screenshot-initial.png');
  console.log('  2. screenshot-final.png');
  console.log('  3. console-output.json');
  console.log(`\nTotal console messages captured: ${logs.length}`);
})();
