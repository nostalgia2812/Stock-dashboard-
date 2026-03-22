@echo off
REM Stock Dashboard - Master Setup & Run Script for Windows
REM This script sets up and runs both the backend (Flask) and frontend (React)

setlocal enabledelayedexpansion

REM Configuration
set BACKEND_PORT=5000
set FRONTEND_PORT=3000

REM Logging functions
for /f "delims=" %%A in ('echo prompt $H ^| cmd') do set "BS=%%A"

:parse_args
if "%~1"=="" (
    set "COMMAND=dev"
) else (
    set "COMMAND=%~1"
)

if "%~2"=="--backend-port" (
    set "BACKEND_PORT=%~3"
)
if "%~2"=="--frontend-port" (
    set "FRONTEND_PORT=%~3"
)

REM Colors for output
set "GREEN=[32m"
set "BLUE=[34m"
set "YELLOW=[33m"
set "RED=[31m"
set "NC=[0m"

REM Show help
if "%COMMAND%"=="help" goto :show_help
if "%COMMAND%"=="--help" goto :show_help
if "%COMMAND%"=="-h" goto :show_help

REM Check requirements
echo.
echo [INFO] Checking system requirements...

python --version >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Python is not installed or not in PATH. Please install Python 3.9 or higher.
    exit /b 1
)

node --version >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Node.js is not installed or not in PATH. Please install Node.js 16 or higher.
    exit /b 1
)

echo [SUCCESS] System requirements satisfied

REM Execute command
if "%COMMAND%"=="setup" goto :setup
if "%COMMAND%"=="dev" goto :dev
if "%COMMAND%"=="build" goto :build
if "%COMMAND%"=="clean" goto :clean
if "%COMMAND%"=="stop" goto :stop
goto :invalid_command

REM Setup
:setup
echo.
echo [INFO] Setting up backend...
cd backend
if not exist venv (
    echo [INFO] Creating Python virtual environment...
    python -m venv venv
)
call venv\Scripts\activate.bat
pip install --upgrade pip setuptools wheel
if exist requirements.txt (
    echo [INFO] Installing Python dependencies...
    pip install -r requirements.txt
) else (
    echo [WARNING] requirements.txt not found. Installing essentials...
    pip install flask yfinance python-dotenv
)
cd ..
echo [SUCCESS] Backend setup complete

echo.
echo [INFO] Setting up frontend...
cd frontend
if exist package.json (
    echo [INFO] Installing Node dependencies...
    call npm install
) else (
    echo [WARNING] package.json not found. Creating React app...
    call npx create-react-app .
)
cd ..
echo [SUCCESS] Frontend setup complete

echo.
echo [SUCCESS] Setup complete! Run 'run.bat dev' to start the application.
goto :end

REM Development
:dev
if not exist backend\venv (
    goto :setup
)

echo.
echo [INFO] Starting development servers...
echo.

REM Start backend
echo [INFO] Starting backend server on port %BACKEND_PORT%...
cd backend
call venv\Scripts\activate.bat
set FLASK_APP=app.py
set FLASK_ENV=development
start "Stock Dashboard Backend" cmd /k python -m flask run --port %BACKEND_PORT%
cd ..
timeout /t 2 /nobreak

REM Start frontend
echo [INFO] Starting frontend server on port %FRONTEND_PORT%...
cd frontend
set REACT_APP_API_URL=http://localhost:%BACKEND_PORT%
set PORT=%FRONTEND_PORT%
start "Stock Dashboard Frontend" cmd /k call npm start
cd ..

echo.
echo [SUCCESS] All services started!
echo [INFO] Backend:  http://localhost:%BACKEND_PORT%
echo [INFO] Frontend: http://localhost:%FRONTEND_PORT%
echo [INFO] Close the command windows to stop the services.
echo.
goto :end

REM Build
:build
echo.
echo [INFO] Building project for production...

echo [INFO] Building backend...
cd backend
call venv\Scripts\activate.bat
pip install -r requirements.txt
cd ..

echo [INFO] Building frontend...
cd frontend
call npm install
call npm run build
cd ..

echo.
echo [SUCCESS] Build complete. Frontend ready in frontend\build\
goto :end

REM Clean
:clean
echo.
echo [WARNING] This will remove all installed dependencies and build artifacts.
set /p CONFIRM="Are you sure? (y/n): "
if /i not "%CONFIRM%"=="y" (
    echo [INFO] Clean cancelled
    goto :end
)

echo [INFO] Cleaning project...

REM Remove backend artifacts
if exist backend\venv rmdir /s /q backend\venv
if exist backend\__pycache__ rmdir /s /q backend\__pycache__
if exist backend\.pytest_cache rmdir /s /q backend\.pytest_cache
del /q backend\*.pyc 2>nul

REM Remove frontend artifacts
if exist frontend\node_modules rmdir /s /q frontend\node_modules
if exist frontend\build rmdir /s /q frontend\build
del /q frontend\package-lock.json 2>nul

REM Remove root artifacts
if exist .coverage rmdir /s /q .coverage
if exist .pytest_cache rmdir /s /q .pytest_cache

echo [SUCCESS] Clean complete
goto :end

REM Stop
:stop
echo.
echo [INFO] Stopping services...
taskkill /FI "WINDOWTITLE eq Stock Dashboard*" /T /F 2>nul
echo [SUCCESS] Services stopped
goto :end

REM Show help
:show_help
echo.
echo Stock Dashboard - Master Setup and Run Script
echo.
echo Usage: run.bat [COMMAND] [OPTIONS]
echo.
echo Commands:
echo   setup              Setup the project (install dependencies^)
echo   dev                Run development servers (default^)
echo   build              Build the project for production
echo   clean              Clean all generated files and caches
echo   stop               Stop running services
echo   help               Show this help message
echo.
echo Options:
echo   --backend-port PORT    Backend port (default: 5000^)
echo   --frontend-port PORT   Frontend port (default: 3000^)
echo.
echo Examples:
echo   run.bat setup
echo   run.bat dev --backend-port 8000
echo   run.bat build
echo   run.bat clean
echo.
goto :end

REM Invalid command
:invalid_command
echo.
echo [ERROR] Unknown command: %COMMAND%
echo Run 'run.bat help' for usage information.
exit /b 1

:end
endlocal
