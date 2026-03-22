# Chrome DevTools MCP - Quick Start Guide

## Overview

The Stock Dashboard now includes **Chrome DevTools MCP** for browser automation, testing, and performance analysis.

## Quick Setup (2 minutes)

### 1. Install Dependencies
```bash
cd frontend
npm install
```

### 2. Start the App
```bash
npm start
```

The app opens at `http://localhost:3000`

### 3. (Optional) Start the MCP Server

For local browser automation testing:

**Unix/Linux/macOS:**
```bash
bash scripts/start-mcp-server.sh
```

**Windows:**
```cmd
scripts\start-mcp-server.bat
```

## Using Browser Automation

### Option A: Use the UI Component

Import the `AutomationExample` component in your app:

```jsx
import AutomationExample from './components/AutomationExample';

function App() {
  return (
    <div>
      <h1>Stock Dashboard</h1>
      <AutomationExample />
    </div>
  );
}
```

### Option B: Use Programmatically

```javascript
import { browserAutomation } from './services/browserAutomation';

// Initialize
await browserAutomation.initialize();

// Navigate and automate
const result = await browserAutomation.navigateAndAutomate('https://example.com', [
  { type: 'click', selector: '.button' },
  { type: 'screenshot' }
]);

// Analyze performance
const perfData = await browserAutomation.analyzePerformance('https://example.com');

// Close
await browserAutomation.close();
```

## What Can You Automate?

✅ **Navigation** - Navigate to URLs, open/close tabs  
✅ **User Interaction** - Click, fill inputs, press keys, drag, hover  
✅ **Screenshots** - Capture page screenshots and DOM snapshots  
✅ **Performance** - Get performance metrics and run Lighthouse audits  
✅ **Network** - Monitor network requests and responses  
✅ **Debugging** - Execute JavaScript, check console messages  
✅ **Testing** - Create automated testing workflows  

## MCP Configuration Files

- **`src/services/mcpConfig.js`** - Server configurations
- **`src/services/browserAutomation.js`** - Main automation service
- **`src/components/AutomationControl.js`** - Full-featured UI component
- **`src/components/AutomationExample.js`** - Practical examples
- **`MCP_INTEGRATION_GUIDE.md`** - Comprehensive documentation

## Common Use Cases

### 1. Monitor Stock Price
```javascript
await browserAutomation.takeScreenshot(); // Capture current state
```

### 2. Test Stock Search
```javascript
await browserAutomation.navigateAndAutomate('http://localhost:3000', [
  { type: 'fill', selector: 'input.search-input', text: 'AAPL' },
  { type: 'click', selector: 'button.search-button' },
  { type: 'waitFor', selector: '.stock-info' },
  { type: 'screenshot' }
]);
```

### 3. Check Performance
```javascript
await browserAutomation.analyzePerformance(window.location.href);
```

### 4. Run Lighthouse Audit
```javascript
await browserAutomation.runLighthouseAudit(window.location.href);
```

## Docker Support

Optional MCP server in docker-compose:

```bash
# Enable MCP service
docker-compose --profile automation up

# Or without MCP
docker-compose up
```

## Requirements

- Node.js 20.19+
- npm (comes with Node)
- Google Chrome or Chromium

## Troubleshooting

| Problem | Solution |
|---------|----------|
| Chrome not found | Install Google Chrome or Chromium |
| Script permission denied | `chmod +x frontend/scripts/start-mcp-server.sh` |
| Port already in use | Check if another service is running on that port |
| Connection refused | Ensure MCP server is running with startup script |

## Next Steps

1. **Explore Examples** - Check `AutomationExample` component in the UI
2. **Read Full Guide** - See `MCP_INTEGRATION_GUIDE.md` for detailed docs
3. **Create Custom Workflows** - Build automation for your specific needs
4. **Integrate with Backend** - Connect automation to Flask API for testing

## Resources

- [Chrome DevTools MCP GitHub](https://github.com/ChromeDevTools/chrome-devtools-mcp)
- [Puppeteer Documentation](https://puppeteer.dev)
- [Model Context Protocol](https://modelcontextprotocol.io)

## Security Notes

⚠️ Browser automation exposes your browser content to the MCP server.  
⚠️ Avoid testing with sensitive personal information.  
⚠️ Use `--accept-insecure-certs` cautiously (development only).

---

**Version**: 1.0.0  
**Last Updated**: 2024
