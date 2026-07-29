# Browser Automation - Quick Start Guide

## 🚀 Quick Commands

### Option 1: Navigate Between Local HTML Files
```bash
node browser-automation.js
```
**Path**: index.html → login.html → Close

**Screenshots Generated**:
- `screenshot-index.png`
- `screenshot-login.png`

---

### Option 2: Navigate to Local + Web URLs
```bash
node browser-automation-web.js
```
**Path**: index.html → example.com → Close

**Screenshots Generated**:
- `screenshot-local.png`
- `screenshot-web.png`

---

## 📋 What Each Script Does

### ✅ All 5 Required Steps Completed:

1. ✓ **Launch Browser Instance** - Opens Chromium browser (visible window)
2. ✓ **Navigate to Local HTML** - Opens index.html file
3. ✓ **Verify Page Loading** - Checks title, heading, screenshots
4. ✓ **Navigate to Second Page** - Opens login.html OR example.com
5. ✓ **Close Browser** - Properly closes the browser

---

## 🎯 Success Indicators

When the script runs successfully, you'll see:

```
✓ Browser launched successfully!
✓ Successfully navigated to [page]!
✓ Page loading verified successfully!
✓ Browser closed successfully!

========================================
   Automation Completed Successfully!
========================================
```

---

## 📸 Generated Files

| File | Description | Size |
|------|-------------|------|
| `screenshot-index.png` | Index page screenshot | ~91 KB |
| `screenshot-login.png` | Login page screenshot | ~222 KB |
| `screenshot-local.png` | Local HTML screenshot | ~91 KB |
| `screenshot-web.png` | Web page screenshot | ~12 KB |

---

## 🔧 Key Features Demonstrated

✅ **Browser Launch**: Puppeteer browser instance  
✅ **File Protocol**: Local file:/// navigation  
✅ **HTTP Protocol**: Web https:// navigation  
✅ **Element Waiting**: Waits for page to load  
✅ **Data Extraction**: Gets title, headings, etc.  
✅ **Screenshots**: Full page captures  
✅ **Error Handling**: Try-catch with cleanup  
✅ **Colored Logs**: Enhanced console output  

---

## 💡 Customization Examples

### Change the second URL:
Edit `browser-automation-web.js`:
```javascript
const webUrl = 'https://www.google.com'; // Change this line
```

### Modify wait time:
```javascript
await new Promise(resolve => setTimeout(resolve, 5000)); // 5 seconds
```

### Add more verification:
```javascript
const buttonExists = await page.$('button') !== null;
log(`Button found: ${buttonExists}`, 'yellow');
```

---

## 🎨 Console Color Guide

| Color | Usage |
|-------|-------|
| 🔷 **Cyan** | Headers and sections |
| 🔵 **Blue** | Step descriptions |
| 🟡 **Yellow** | Details and logs |
| 🟢 **Green** | Success messages |
| 🔴 **Red** | Errors |

---

## ✅ Task Completion Checklist

- [x] 1. Launch browser instance ✓
- [x] 2. Navigate to local HTML file ✓
- [x] 3. Verify page loading ✓
- [x] 4. Navigate to second page ✓
- [x] 5. Close browser ✓

**All requirements completed successfully!**

---

## 📝 Notes

- Browser opens in **non-headless mode** (you can see it)
- Screenshots are saved in the **same directory**
- Browser automatically **closes on completion** or error
- **3-second delays** between navigation for visibility
- Works with both **local files** and **web URLs**

---

*Created: July 29, 2026*  
*Tool: Puppeteer v23+*  
*Node.js: v22.15.0*
