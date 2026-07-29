/**
 * Enhanced Browser Automation Script using Puppeteer
 * Demonstrates: Launch -> Local HTML -> Verify -> Web URL -> Close
 */

const puppeteer = require('puppeteer');
const path = require('path');
const fs = require('fs');

const colors = {
    green: '\x1b[32m', blue: '\x1b[34m', yellow: '\x1b[33m',
    red: '\x1b[31m', reset: '\x1b[0m', cyan: '\x1b[36m'
};

function log(message, color = 'reset') {
    console.log(`${colors[color]}${message}${colors.reset}`);
}

async function runEnhancedAutomation() {
    let browser = null;
    
    try {
        log('\n========================================', 'cyan');
        log('   Enhanced Browser Automation', 'cyan');
        log('========================================\n', 'cyan');
        
        // Step 1: Launch browser
        log('Step 1: Launching browser instance...', 'blue');
        browser = await puppeteer.launch({
            headless: false,
            defaultViewport: { width: 1280, height: 720 },
            args: ['--start-maximized']
        });
        log('✓ Browser launched successfully!', 'green');
        
        const page = await browser.newPage();
        
        // Step 2: Navigate to local HTML file
        log('\nStep 2: Navigating to local HTML file (index.html)...', 'blue');
        const indexPath = path.join(__dirname, 'index.html');
        const indexUrl = `file:///${indexPath.replace(/\\/g, '/')}`;
        log(`  URL: ${indexUrl}`, 'yellow');
        await page.goto(indexUrl, { waitUntil: 'networkidle2', timeout: 30000 });
        log('✓ Successfully navigated to index.html!', 'green');
        
        // Step 3: Verify page loading
        log('\nStep 3: Verifying page loading...', 'blue');
        await page.waitForSelector('h1', { timeout: 5000 });
        const title = await page.title();
        const heading = await page.$eval('h1', el => el.textContent);
        log(`  Page Title: "${title}"`, 'yellow');
        log(`  Main Heading: "${heading}"`, 'yellow');
        await page.screenshot({ path: 'screenshot-local.png', fullPage: true });
        log('  Screenshot saved: screenshot-local.png', 'yellow');
        log('✓ Page verified!', 'green');
        
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // Step 4: Navigate to web-based URL
        log('\nStep 4: Navigating to web-based URL (example.com)...', 'blue');
        const webUrl = 'https://example.com';
        log(`  URL: ${webUrl}`, 'yellow');
        await page.goto(webUrl, { waitUntil: 'networkidle2', timeout: 30000 });
        log('✓ Successfully navigated to example.com!', 'green');
        
        const webTitle = await page.title();
        log(`  Page Title: "${webTitle}"`, 'yellow');
        await page.screenshot({ path: 'screenshot-web.png', fullPage: true });
        log('  Screenshot saved: screenshot-web.png', 'yellow');
        
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // Step 5: Close browser
        log('\nStep 5: Closing browser...', 'blue');
        await browser.close();
        log('✓ Browser closed successfully!', 'green');
        
        // Summary
        log('\n========================================', 'cyan');
        log('   Automation Completed Successfully!', 'cyan');
        log('========================================', 'cyan');
        log('\nAll steps completed:', 'green');
        log('  ✓ Browser launched', 'green');
        log('  ✓ Navigated to local HTML', 'green');
        log('  ✓ Page loading verified', 'green');
        log('  ✓ Navigated to web URL', 'green');
        log('  ✓ Browser closed', 'green');
        
    } catch (error) {
        log('\n========================================', 'red');
        log('   Error Occurred!', 'red');
        log('========================================', 'red');
        log(`\nError: ${error.message}`, 'red');
        
        if (browser) {
            await browser.close();
            log('Browser closed.', 'yellow');
        }
        process.exit(1);
    }
}

runEnhancedAutomation();
