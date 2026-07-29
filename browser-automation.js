/**
 * Browser Automation Script using Puppeteer
 * This script demonstrates: Launch browser -> Navigate to HTML files -> Verify -> Close
 */

const puppeteer = require('puppeteer');
const path = require('path');
const fs = require('fs');

// Color codes for console output
const colors = {
    green: '\x1b[32m', blue: '\x1b[34m', yellow: '\x1b[33m',
    red: '\x1b[31m', reset: '\x1b[0m', cyan: '\x1b[36m'
};

function log(message, color = 'reset') {
    console.log(`${colors[color]}${message}${colors.reset}`);
}

async function runBrowserAutomation() {
    let browser = null;
    
    try {
        log('\n========================================', 'cyan');
        log('   Browser Automation Starting...', 'cyan');
        log('========================================\n', 'cyan');
        
        // Step 1: Launch browser instance
        log('Step 1: Launching browser instance...', 'blue');
        browser = await puppeteer.launch({
            headless: false,
            defaultViewport: { width: 1280, height: 720 },
            args: ['--start-maximized']
        });
        log('✓ Browser launched successfully!', 'green');
        
        const page = await browser.newPage();
        page.on('console', msg => log(`  [Page Log]: ${msg.text()}`, 'yellow'));
        
        // Step 2: Navigate to first local HTML file
        log('\nStep 2: Navigating to local HTML file (index.html)...', 'blue');
        const indexPath = path.join(__dirname, 'index.html');
        if (!fs.existsSync(indexPath)) {
            throw new Error(`File not found: ${indexPath}`);
        }
        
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
        
        await page.screenshot({ path: 'screenshot-index.png', fullPage: true });
        log('  Screenshot saved: screenshot-index.png', 'yellow');
        log('✓ Page loading verified successfully!', 'green');
        
        log('\n  Waiting 3 seconds...', 'yellow');
        await new Promise(resolve => setTimeout(resolve, 3000));
        
        // Step 4: Navigate to second page
        log('\nStep 4: Navigating to second page (login.html)...', 'blue');
        const loginPath = path.join(__dirname, 'login.html');
        if (!fs.existsSync(loginPath)) {
            throw new Error(`File not found: ${loginPath}`);
        }
        
        const loginUrl = `file:///${loginPath.replace(/\\/g, '/')}`;
        log(`  URL: ${loginUrl}`, 'yellow');
        await page.goto(loginUrl, { waitUntil: 'networkidle2', timeout: 30000 });
        log('✓ Successfully navigated to login.html!', 'green');
        
        const loginTitle = await page.title();
        log(`  Page Title: "${loginTitle}"`, 'yellow');
        
        await page.screenshot({ path: 'screenshot-login.png', fullPage: true });
        log('  Screenshot saved: screenshot-login.png', 'yellow');
        
        log('\n  Waiting 3 seconds...', 'yellow');
        await new Promise(resolve => setTimeout(resolve, 3000));
        
        // Step 5: Close browser
        log('\nStep 5: Closing browser...', 'blue');
        await browser.close();
        log('✓ Browser closed successfully!', 'green');
        
        // Summary
        log('\n========================================', 'cyan');
        log('   Automation Completed Successfully!', 'cyan');
        log('========================================', 'cyan');
        log('\nSummary:', 'green');
        log('  ✓ Browser launched', 'green');
        log('  ✓ Navigated to index.html', 'green');
        log('  ✓ Page loading verified', 'green');
        log('  ✓ Navigated to login.html', 'green');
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

runBrowserAutomation();
