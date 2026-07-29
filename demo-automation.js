const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

const logs = [];

(async () => {
  console.log('Step 1: Launching browser...');
  const browser = await puppeteer.launch({ 
    headless: false, 
    defaultViewport: { width: 1280, height: 800 } 
  });
  const page = await browser.newPage();
  
  page.on('console', msg => {
    const entry = { type: msg.type(), text: msg.text(), time: new Date().toISOString() };
    logs.push(entry);
    console.log(`[Browser Console ${msg.type()}]: ${msg.text()}`);
  });
  
  const htmlPath = path.join(__dirname, 'test-console-page.html');
  await page.goto('file:///' + htmlPath.replace(/\\/g, '/'));
  await page.waitForSelector('h1');
  await new Promise(r => setTimeout(r, 1500));
  console.log('Step 1 Complete: Browser launched and page loaded');
  
  console.log('\nStep 2: Capturing initial screenshot...');
  await page.screenshot({ path: 'screenshot-initial.png', fullPage: true });
  console.log('Step 2 Complete: screenshot-initial.png saved');
  
  console.log('\nStep 3: Triggering JavaScript...');
  await page.evaluate(() => document.getElementById('triggerBtn').click());
  await new Promise(r => setTimeout(r, 500));
  await page.evaluate(() => document.getElementById('incrementBtn').click());
  await new Promise(r => setTimeout(r, 500));
  await page.evaluate(() => document.getElementById('addItemBtn').click());
  await new Promise(r => setTimeout(r, 1000));
  console.log('Step 3 Complete: JavaScript triggered');
  
  console.log(`\nStep 4: Captured ${logs.length} console messages`);
  fs.writeFileSync('console-output.json', JSON.stringify(logs, null, 2));
  console.log('Step 4 Complete: console-output.json saved');
  
  console.log('\nStep 5: Capturing final screenshot...');
  await page.screenshot({ path: 'screenshot-final.png', fullPage: true });
  console.log('Step 5 Complete: screenshot-final.png saved');
  
  await new Promise(r => setTimeout(r, 2000));
  await browser.close();
  console.log('\n✅ All steps completed!');
  console.log('Generated files: screenshot-initial.png, screenshot-final.png, console-output.json');
})();
