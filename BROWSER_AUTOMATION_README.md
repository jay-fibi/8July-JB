# Browser Automation with Puppeteer

This project demonstrates browser automation using Puppeteer to launch a browser, navigate to HTML files, verify page loading, and close the browser.

## Prerequisites

- Node.js (v22.15.0 or later)
- npm (v10.9.2 or later)

## Installation

The project has already been initialized with the necessary dependencies:

```bash
npm init -y
npm install puppeteer
```

## Files

### 1. `browser-automation.js`
Main automation script that performs the following tasks:
- **Step 1:** Launch a browser instance (Chromium via Puppeteer)
- **Step 2:** Navigate to a local HTML file (`index.html`)
- **Step 3:** Verify page loading by checking title, heading, and elements
- **Step 4:** Navigate to a second local page (`login.html`)
- **Step 5:** Close the browser

### 2. `browser-automation-web.js`
Enhanced version that navigates to both local and web-based URLs:
- Navigates to local `index.html`
- Then navigates to a web-based URL (`example.com`)

## Usage

### Run the basic automation (local HTML files only):
```bash
node browser-automation.js
```

### Run the enhanced automation (local + web):
```bash
node browser-automation-web.js
```

## Features

✅ **Browser Launch**: Launches Chromium browser in non-headless mode (visible browser window)

✅ **Local File Navigation**: Successfully navigates to local HTML files using `file:///` protocol

✅ **Page Verification**: 
- Waits for page elements to load
- Extracts and displays page title
- Captures page heading text
- Takes full-page screenshots

✅ **Web Navigation**: Can navigate to web-based URLs (in enhanced version)

✅ **Error Handling**: Comprehensive error handling with colored console output

✅ **Screenshots**: Automatically saves screenshots for verification

## Output

The scripts generate the following output files:

### browser-automation.js:
- `screenshot-index.png` - Screenshot of index.html
- `screenshot-login.png` - Screenshot of login.html

### browser-automation-web.js:
- `screenshot-local.png` - Screenshot of local HTML file
- `screenshot-web.png` - Screenshot of web URL

## Console Output

The scripts provide colored console output:
- 🔵 **Blue**: Step descriptions
- 🟡 **Yellow**: Details and information
- 🟢 **Green**: Success messages
- 🔴 **Red**: Error messages
- 🔷 **Cyan**: Section headers

## Example Output

```
========================================
   Browser Automation Starting...
========================================

Step 1: Launching browser instance...
✓ Browser launched successfully!

Step 2: Navigating to local HTML file (index.html)...
  URL: file:///C:/Users/Dell/Desktop/29Jul-VSC/index.html
  [Page Log]: Page loaded successfully!
✓ Successfully navigated to index.html!

Step 3: Verifying page loading...
  Page Title: "My Web Page"
  Main Heading: "Welcome to My Web Page"
  Screenshot saved: screenshot-index.png
✓ Page loading verified successfully!

  Waiting 3 seconds...

Step 4: Navigating to second page (login.html)...
  URL: file:///C:/Users/Dell/Desktop/29Jul-VSC/login.html
✓ Successfully navigated to login.html!
  Page Title: "Login"
  Screenshot saved: screenshot-login.png

  Waiting 3 seconds...

Step 5: Closing browser...
✓ Browser closed successfully!

========================================
   Automation Completed Successfully!
========================================

Summary:
  ✓ Browser launched
  ✓ Navigated to index.html
  ✓ Page loading verified
  ✓ Navigated to login.html
  ✓ Browser closed
```

## Technical Details

### Browser Configuration
```javascript
browser = await puppeteer.launch({
    headless: false,          // Shows browser window
    defaultViewport: {        // Sets viewport size
        width: 1280, 
        height: 720 
    },
    args: ['--start-maximized'] // Maximizes browser window
});
```

### Navigation Options
```javascript
await page.goto(url, {
    waitUntil: 'networkidle2',  // Waits until no more than 2 network connections
    timeout: 30000              // 30 second timeout
});
```

### Page Verification
- Uses `waitForSelector()` to ensure elements are loaded
- Extracts text content using `$eval()`
- Captures screenshots with `screenshot()`

## Troubleshooting

### Issue: "page.waitForTimeout is not a function"
**Solution**: Use `await new Promise(resolve => setTimeout(resolve, ms))` instead (already implemented)

### Issue: Browser doesn't close properly
**Solution**: Error handling ensures browser closes even on errors

### Issue: File not found errors
**Solution**: Script validates file existence before navigation

## Customization

### Change wait times:
```javascript
await new Promise(resolve => setTimeout(resolve, 5000)); // Wait 5 seconds
```

### Add more verification steps:
```javascript
const elementText = await page.$eval('.my-class', el => el.textContent);
log(`Found element: ${elementText}`, 'yellow');
```

### Navigate to different URLs:
```javascript
const myUrl = 'https://www.google.com';
await page.goto(myUrl, { waitUntil: 'networkidle2' });
```

## License

This project is created for educational and demonstration purposes.

## Author

Created using Cline AI Assistant on July 29, 2026
