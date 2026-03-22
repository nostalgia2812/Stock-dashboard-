# Chrome DevTools MCP Integration Guide

This guide covers the integration of Chrome DevTools MCP (Model Context Protocol) into the Stock Dashboard application for browser automation and testing.

## Overview

Chrome DevTools MCP provides browser automation capabilities including:
- Automated navigation and page interaction
- Performance analysis and Lighthouse audits
- Network request inspection
- Screenshot capture
- Console message tracking
- JavaScript evaluation in browser context

## Architecture

### Components

1. **MCP Configuration** (`src/services/mcpConfig.js`)
   - Defines different MCP server configurations
   - Supports multiple modes: default, slim, and development
   - Configuration can be adjusted for different use cases

2. **Browser Automation Service** (`src/services/browserAutomation.js`)
   - Main service class for browser automation
   - Handles initialization and command execution
   - Provides methods for common automation tasks
   - Singleton pattern for easy global access

3. **Automation Control Component** (`src/components/AutomationControl.js`)
   - React component for UI-based automation control
   - Provides visual interface for executing actions
   - Displays results of automation operations
   - Supports multiple action types (click, fill, screenshot, etc.)

4. **Startup Scripts**
   - `frontend/scripts/start-mcp-server.sh` (Unix/Linux/macOS)
   - `frontend/scripts/start-mcp-server.bat` (Windows)
   - Easy server startup with different modes

## Installation & Setup

### Prerequisites

- Node.js v20.19 or later
- npm (included with Node.js)
- Google Chrome or Chromium browser

### Quick Start

1. **Install Dependencies**
   ```bash
   cd frontend
   npm install
   ```

2. **Start the MCP Server** (optional, for local testing)
   
   **Unix/Linux/macOS:**
   ```bash
   bash scripts/start-mcp-server.sh
   ```
   
   **Windows:**
   ```cmd
   scripts\start-mcp-server.bat
   ```

3. **Start the React Application**
   ```bash
   npm start
   ```

The application will open at `http://localhost:3000`

## Usage

### Using the AutomationControl Component

Import and use the component in your React app:

```jsx
import AutomationControl from './components/AutomationControl';

function App() {
  return (
    <div>
      <h1>Stock Dashboard</h1>
      <AutomationControl />
    </div>
  );
}
```

### Using the Browser Automation Service Programmatically

```javascript
import { browserAutomation } from './services/browserAutomation';

// Initialize the service
await browserAutomation.initialize();

// Navigate to a URL and perform actions
const result = await browserAutomation.navigateAndAutomate('https://example.com', [
  { type: 'click', selector: '.button-class' },
  { type: 'fill', selector: 'input[name="search"]', text: 'test' },
  { type: 'screenshot' }
]);

// Analyze performance
const perfResult = await browserAutomation.analyzePerformance('https://example.com');

// Get network requests
const networkResult = await browserAutomation.getNetworkRequests();

// Close the service when done
await browserAutomation.close();
```

## MCP Server Modes

### Default Mode
```bash
npx chrome-devtools-mcp@latest
```
Full-featured browser automation with all tools available.

### Slim Mode
```bash
npx chrome-devtools-mcp@latest --slim --headless
```
Lightweight mode with only essential tools:
- `navigate_page` - Navigate to URLs
- `evaluate_script` - Execute JavaScript
- `take_screenshot` - Capture screenshots

### Development Mode
```bash
npx chrome-devtools-mcp@latest --logFile=./mcp-debug.log
```
Includes detailed logging for debugging purposes.

### Headless Mode
```bash
npx chrome-devtools-mcp@latest --headless
```
Runs without a visible browser window.

## Available Automation Actions

### Navigation Actions
- `navigate_page` - Navigate to a URL
- `new_page` - Create a new browser tab
- `close_page` - Close a tab
- `wait_for` - Wait for element to appear

### Input Actions
- `click` - Click an element
- `fill` - Fill an input field
- `type_text` - Type text
- `press_key` - Press a keyboard key
- `drag` - Drag an element
- `hover` - Hover over an element

### Debugging Actions
- `screenshot` - Take a page screenshot
- `evaluate_script` - Execute JavaScript
- `list_console_messages` - Get console logs
- `take_snapshot` - Take DOM snapshot

### Performance Actions
- `performance_start_trace` - Start performance trace
- `performance_stop_trace` - Stop performance trace
- `performance_analyze_insight` - Analyze performance data
- `lighthouse_audit` - Run Lighthouse audit

### Network Actions
- `list_network_requests` - Get all network requests
- `get_network_request` - Get specific request details

## Configuration Options

The MCP server supports various configuration options:

```javascript
{
  --headless               // Run without visible browser
  --browser-url=URL       // Connect to existing Chrome instance
  --viewport=WIDTHxHEIGHT // Set viewport size (e.g., 1280x720)
  --proxy-server=URL      // Configure proxy
  --accept-insecure-certs // Ignore SSL certificate errors
  --slim                  // Use slim mode (3 tools only)
  --logFile=PATH          // Write debug logs to file
  --user-data-dir=PATH    // Custom Chrome profile directory
  --channel=CHANNEL       // Chrome channel (stable/beta/dev/canary)
}
```

## Docker Integration

### Running with Docker Compose

The `docker-compose.yml` includes an optional MCP server service that can be enabled:

**To enable the MCP service:**

1. Uncomment the `mcp-server` section in `docker-compose.yml`
2. Run with the automation profile:
   ```bash
   docker-compose --profile automation up
   ```

**To use without MCP:**
```bash
docker-compose up
```

## Environment Variables

Set these environment variables to customize behavior:

```bash
# Enable MCP service in docker-compose
DOCKER_PROFILE=automation

# Configure Chrome channel
CHROME_CHANNEL=stable

# Disable usage statistics
CHROME_DEVTOOLS_MCP_NO_USAGE_STATISTICS=true

# Enable debug logging
DEBUG=*
```

## Performance Considerations

1. **Headless Mode**: Use `--headless` for faster execution in automated scenarios
2. **Slim Mode**: Use `--slim` for minimal overhead if only basic features are needed
3. **Isolated Profiles**: Use `--isolated` for temporary user data directories
4. **Resource Management**: Close the browser instance when automation is complete

## Troubleshooting

### Chrome Not Found
**Error**: "Failed to launch Chrome"
**Solution**: Install Google Chrome or Chromium. Ensure it's in PATH or set `--executable-path`

### Connection Refused
**Error**: "connect ECONNREFUSED"
**Solution**: Ensure the MCP server is running. Start it with the startup script.

### Permission Denied
**Error**: "Permission denied" on startup script
**Solution**: Make the script executable:
```bash
chmod +x frontend/scripts/start-mcp-server.sh
```

### SSL Certificate Errors
**Error**: "CERTIFICATE_VERIFY_FAILED"
**Solution**: Run with `--accept-insecure-certs` flag (use with caution)

## Security Considerations

⚠️ **Important Security Notes:**

1. **Browser Content Exposure**: The MCP server exposes browser contents to AI clients. Avoid sensitive/personal information.

2. **Remote Debugging Port**: If using `--browser-url`, the debugging port should not be exposed publicly. Use with caution.

3. **Certificate Warnings**: Using `--accept-insecure-certs` bypasses security checks. Only use in development.

4. **Usage Statistics**: By default, usage statistics are collected. Opt-out with `--no-usage-statistics`.

## Advanced Usage

### Connecting to Existing Chrome Instance

```javascript
// Configure to connect to a running Chrome instance
const config = {
  chrome_devtools: {
    command: 'npx',
    args: ['-y', 'chrome-devtools-mcp@latest', '--browser-url=http://127.0.0.1:9222']
  }
};
```

Start Chrome with remote debugging:
```bash
# macOS
/Applications/Google\ Chrome.app/Contents/MacOS/Google\ Chrome --remote-debugging-port=9222

# Linux
google-chrome --remote-debugging-port=9222

# Windows
"C:\Program Files\Google\Chrome\Application\chrome.exe" --remote-debugging-port=9222
```

### Custom Automation Workflows

Create custom workflows by chaining actions:

```javascript
async function automateStockSearch(stockSymbol) {
  await browserAutomation.initialize();
  
  const result = await browserAutomation.navigateAndAutomate(
    'https://www.example.com/stocks',
    [
      { type: 'fill', selector: 'input[placeholder="Search"]', text: stockSymbol },
      { type: 'press_key', key: 'Enter' },
      { type: 'waitFor', selector: '.stock-results' },
      { type: 'screenshot' }
    ]
  );
  
  await browserAutomation.close();
  return result;
}
```

## Resources

- [Chrome DevTools MCP GitHub](https://github.com/ChromeDevTools/chrome-devtools-mcp)
- [MCP Protocol Documentation](https://modelcontextprotocol.io)
- [Puppeteer Documentation](https://puppeteer.dev)
- [Chrome DevTools Documentation](https://developer.chrome.com/docs/devtools/)

## Support

For issues or questions:
1. Check the troubleshooting section
2. Review the Chrome DevTools MCP GitHub repository
3. Check application logs for detailed error messages
4. Ensure all prerequisites are installed

---

**Last Updated**: 2024
**Version**: 1.0.0
