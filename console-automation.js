/**
 * Browser Console Automation Script
 * Demonstrates: Launch -> Initial Screenshot -> Trigger JS with Console Logs -> Capture Console -> Final Screenshot
 */

const puppeteer = require('puppeteer');
const path = require('path');
const fs = require('fs');

// Color codes for console output
const colors = {
    green: '\x1b[32m', blue: '\x1b[34m', yellow: '\x1b[33m',
    red: '\x1b[31m', reset: '\x1b[0m', cyan: '\x1b[36m',
    magenta: '\x1b[35m'
};

function log(message, color = 'reset') {
    console.log(`${colors[color]}${message}${colors.reset}`);
}

// Array to store console messages from the browser
const consoleMessages = [];


async function runConsoleAutomation() {
    let browser = null;
    
    try {
        log('\n============================================', 'cyan');
        log('   Browser Console Automation Starting...', 'cyan');
        log('============================================\n', 'cyan');
        
        // Step 1: Launch browser to a page with console output
        log('Step 1: Launching browser and navigating to page...', 'blue');
        browser = await puppeteer.launch({
            headless: false,  // Set to true for headless mode
            defaultViewport: { width: 1280, height: 720 },
            args: ['--start-maximized'],
            devtools: false,  // Set to true to open DevTools
            protocolTimeout: 180000  // Increase timeout to 3 minutes
        });
        log('✓ Browser launched successfully!', 'green');
        
        const page = await browser.newPage();
        
        // Listen to all console messages from the page
        page.on('console', async (msg) => {
            const type = msg.type();
            const text = msg.text();
            const timestamp = new Date().toISOString();
            
            consoleMessages.push({
                type: type,
                text: text,
                timestamp: timestamp
            });
            
            // Display console messages with appropriate colors
            const colorMap = {
                'log': 'yellow',
                'info': 'cyan',
                'warn': 'yellow',
                'error': 'red',
                'debug': 'magenta'
            };
            const msgColor = colorMap[type] || 'yellow';
            log(`  [Browser Console - ${type.toUpperCase()}]: ${text}`, msgColor);
        });
        
        // Navigate to the test page
        const testPagePath = path.join(__dirname, 'test-console-page.html');
        if (!fs.existsSync(testPagePath)) {
            throw new Error(`Test page not found: ${testPagePath}`);
        }
        
        const pageUrl = `file:///${testPagePath.replace(/\\/g, '/')}`;
        log(`  Navigating to: ${pageUrl}`, 'yellow');
        await page.goto(pageUrl, { waitUntil: 'domcontentloaded', timeout: 30000 });
        log('✓ Successfully navigated to test page!', 'green');
        
        // Wait for page to fully load and scripts to execute
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // Step 2: Capture initial screenshot
        log('\nStep 2: Capturing initial screenshot...', 'blue');
        const initialScreenshot = 'screenshot-initial.png';
        await page.screenshot({ path: initialScreenshot, fullPage: true });
        log(`✓ Initial screenshot saved: ${initialScreenshot}`, 'green');
        
        // Get initial page state
        const initialTitle = await page.title();
        const initialHeading = await page.$eval('h1', el => el.textContent);
        log(`  Page Title: "${initialTitle}"`, 'yellow');
        log(`  Main Heading: "${initialHeading}"`, 'yellow');
        
        // Step 3: Trigger JavaScript that produces console logs
        log('\nStep 3: Triggering JavaScript with console output...', 'blue');
        log('  Executing JavaScript to generate console logs...', 'yellow');
        
        // Click button to trigger console logs
        await page.waitForSelector('#triggerBtn', { timeout: 10000 });
        await page.evaluate(() => {
            document.getElementById('triggerBtn').click();
        });
        log('✓ Clicked trigger button!', 'green');
        
        // Wait for animations and console logs to complete
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // Trigger additional actions
        log('  Triggering counter actions...', 'yellow');
        await page.evaluate(() => {
            document.getElementById('incrementBtn').click();
        });
        await new Promise(resolve => setTimeout(resolve, 500));
        await page.evaluate(() => {
            document.getElementById('incrementBtn').click();
        });
        await new Promise(resolve => setTimeout(resolve, 500));
        await page.evaluate(() => {
            document.getElementById('decrementBtn').click();
        });
        await new Promise(resolve => setTimeout(resolve, 500));
        
        // Click to add items dynamically
        await page.evaluate(() => {
            document.getElementById('addItemBtn').click();
        });
        await new Promise(resolve => setTimeout(resolve, 500));
        await page.evaluate(() => {
            document.getElementById('addItemBtn').click();
        });
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        
        // Step 4: Capture console output
        log('\nStep 4: Capturing console output...', 'blue');
        log(`  Total console messages captured: ${consoleMessages.length}`, 'yellow');
        
        // Save console logs to a file
        const consoleOutputFile = 'console-output.json';
        fs.writeFileSync(consoleOutputFile, JSON.stringify(consoleMessages, null, 2));
        log(`✓ Console output saved to: ${consoleOutputFile}`, 'green');
        
        // Display summary of console messages
        const messageTypes = consoleMessages.reduce((acc, msg) => {
            acc[msg.type] = (acc[msg.type] || 0) + 1;
            return acc;
        }, {});
        
        log('\n  Console Message Summary:', 'cyan');
        for (const [type, count] of Object.entries(messageTypes)) {
            log(`    - ${type}: ${count} messages`, 'yellow');
        }
        
        // Step 5: Take another screenshot after page changes
        log('\nStep 5: Capturing final screenshot after changes...', 'blue');
        const finalScreenshot = 'screenshot-final.png';
        await page.screenshot({ path: finalScreenshot, fullPage: true });
        log(`✓ Final screenshot saved: ${finalScreenshot}`, 'green');
        
        // Get final page state
        const itemCount = await page.$$eval('#itemList li', items => items.length);
        const counterValue = await page.$eval('#counterValue', el => el.textContent);
        log(`  Items added: ${itemCount}`, 'yellow');
        log(`  Counter value: ${counterValue}`, 'yellow');
        
        // Wait a bit before closing
        log('\n  Waiting 3 seconds before closing...', 'yellow');
        await new Promise(resolve => setTimeout(resolve, 3000));
        
        // Close browser
        log('\nStep 6: Closing browser...', 'blue');
        await browser.close();
        
        // Final Summary
        log('\n============================================', 'cyan');
        log('   Automation Completed Successfully!', 'cyan');
        log('============================================', 'cyan');
        log('\nSummary:', 'green');
        log('  ✓ Browser launched and navigated to page', 'green');
        log(`  ✓ Initial screenshot captured (${initialScreenshot})`, 'green');
        log('  ✓ JavaScript triggered with console logs', 'green');
        log(`  ✓ Console output captured (${consoleMessages.length} messages)`, 'green');
        log(`  ✓ Console logs saved to ${consoleOutputFile}`, 'green');
        log(`  ✓ Final screenshot captured (${finalScreenshot})`, 'green');
        log('  ✓ Browser closed', 'green');
        
        log('\nGenerated Files:', 'cyan');
        log(`  - ${initialScreenshot}`, 'yellow');
        log(`  - ${finalScreenshot}`, 'yellow');
        log(`  - ${consoleOutputFile}`, 'yellow');
        
    } catch (error) {
        log('\n============================================', 'red');
        log('   Error Occurred!', 'red');
        log('============================================', 'red');
        log(`\nError: ${error.message}`, 'red');
        log(`Stack: ${error.stack}`, 'red');
        
        if (browser) {
            await browser.close();
            log('Browser closed.', 'yellow');
        }
        process.exit(1);
    }
}

// Run the automation
runConsoleAutomation();

        log('✓ Browser closed successfully!', 'green');

        log('✓ All JavaScript triggers executed!', 'green');


