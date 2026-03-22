@echo off
REM Chrome DevTools MCP Server Startup Script for Windows
REM This script starts the Chrome DevTools MCP server for browser automation

setlocal enabledelayedexpansion

echo Starting Chrome DevTools MCP Server...

REM Check if Node.js is available
where node >nul 2>nul
if errorlevel 1 (
    echo Error: Node.js is not installed. Please install Node.js v20.19 or later.
    exit /b 1
)

REM Check if Chrome is available
where google-chrome >nul 2>nul
if errorlevel 1 (
    where chromium >nul 2>nul
    if errorlevel 1 (
        echo Warning: Chrome or Chromium is not installed. The MCP server requires Chrome.
        echo Please install Google Chrome to use the browser automation features.
    )
)

REM Determine the mode based on argument
set "MODE=%1"
if "!MODE!"=="" set "MODE=default"

echo MCP Server Mode: !MODE!

if "!MODE!"=="slim" (
    echo Running in slim mode (basic browser tasks only)...
    call npx -y chrome-devtools-mcp@latest --slim --headless
) else if "!MODE!"=="dev" (
    echo Running in development mode with detailed logging...
    call npx -y chrome-devtools-mcp@latest --logFile=.\mcp-debug.log
) else if "!MODE!"=="headless" (
    echo Running in headless mode...
    call npx -y chrome-devtools-mcp@latest --headless
) else (
    echo Running in default mode...
    call npx -y chrome-devtools-mcp@latest
)

endlocal
