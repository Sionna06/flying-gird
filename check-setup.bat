@echo off
echo ========================================
echo React Game Setup Checker
echo ========================================
echo.

echo Checking for Node.js...
node --version >nul 2>&1
if %errorlevel% == 0 (
    echo [OK] Node.js is installed!
    node --version
    echo.
    echo Checking for npm...
    npm --version >nul 2>&1
    if %errorlevel% == 0 (
        echo [OK] npm is installed!
        npm --version
        echo.
        echo ========================================
        echo Setup is complete! You can now run:
        echo   npm install
        echo   npm start
        echo ========================================
    ) else (
        echo [ERROR] npm is not found!
    )
) else (
    echo [ERROR] Node.js is NOT installed!
    echo.
    echo ========================================
    echo ACTION REQUIRED:
    echo ========================================
    echo 1. Install Node.js from: https://nodejs.org/
    echo 2. Download the LTS version
    echo 3. Run the installer
    echo 4. RESTART your computer
    echo 5. Open a NEW terminal and run this check again
    echo.
    echo Opening Node.js download page...
    start https://nodejs.org/
)

echo.
pause

