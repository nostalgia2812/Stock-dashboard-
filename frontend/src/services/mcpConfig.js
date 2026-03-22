/**
 * Chrome DevTools MCP Configuration
 * Provides configuration for browser automation and debugging
 */

export const mcpServerConfig = {
  chrome_devtools: {
    command: 'npx',
    args: ['-y', 'chrome-devtools-mcp@latest'],
    options: {
      headless: true,
      autoConnect: false,
      viewport: '1280x720',
      acceptInsecureCerts: false,
      usageStatistics: true,
    },
  },
};

/**
 * Slim mode configuration for basic browser tasks
 * Only exposes 3 tools: navigation, script execution, screenshots
 */
export const mcpSlimModeConfig = {
  chrome_devtools: {
    command: 'npx',
    args: ['-y', 'chrome-devtools-mcp@latest', '--slim', '--headless'],
  },
};

/**
 * Development mode configuration with debugging
 */
export const mcpDevModeConfig = {
  chrome_devtools: {
    command: 'npx',
    args: ['-y', 'chrome-devtools-mcp@latest', '--logFile=./mcp-debug.log'],
    options: {
      headless: false,
      viewport: '1920x1080',
    },
  },
};

/**
 * Get MCP configuration based on environment
 */
export const getMcpConfig = (mode = 'default') => {
  switch (mode) {
    case 'slim':
      return mcpSlimModeConfig;
    case 'dev':
      return mcpDevModeConfig;
    case 'default':
    default:
      return mcpServerConfig;
  }
};

/**
 * Build MCP server command from config
 */
export const buildMcpCommand = (config = mcpServerConfig) => {
  const serverConfig = config.chrome_devtools;
  return {
    command: serverConfig.command,
    args: serverConfig.args,
  };
};
