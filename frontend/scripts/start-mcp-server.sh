#!/bin/bash

# Chrome DevTools MCP Server Startup Script
# This script starts the Chrome DevTools MCP server for browser automation

set -e

echo "Starting Chrome DevTools MCP Server..."

# Check if Node.js is available
if ! command -v node &> /dev/null; then
    echo "Error: Node.js is not installed. Please install Node.js v20.19 or later."
    exit 1
fi

# Check Node version
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 20 ]; then
    echo "Error: Node.js v20.19 or later is required. Current version: $(node -v)"
    exit 1
fi

# Check if Chrome is available
if ! command -v google-chrome &> /dev/null && ! command -v chromium &> /dev/null; then
    echo "Warning: Chrome or Chromium is not installed. The MCP server requires Chrome."
    echo "Please install Google Chrome to use the browser automation features."
fi

# Determine the mode based on argument
MODE="${1:-default}"

echo "MCP Server Mode: $MODE"

case "$MODE" in
    slim)
        echo "Running in slim mode (basic browser tasks only)..."
        npx -y chrome-devtools-mcp@latest --slim --headless
        ;;
    dev)
        echo "Running in development mode with detailed logging..."
        npx -y chrome-devtools-mcp@latest --logFile=./mcp-debug.log
        ;;
    headless)
        echo "Running in headless mode..."
        npx -y chrome-devtools-mcp@latest --headless
        ;;
    *)
        echo "Running in default mode..."
        npx -y chrome-devtools-mcp@latest
        ;;
esac
