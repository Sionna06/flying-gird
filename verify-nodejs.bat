@echo off
echo ========================================
echo Node.js Installation Verification
echo ========================================
echo.

echo Checking if Node.js is installed...
where node >nul 2>&1
if %errorlevel% == 0 (
    echo [SUCCESS] Node.js is found!
    node --version
    npm --version
    echo.
    echo ========================================
    echo You're ready to continue!
    echo Next steps:
    echo   1. Run: npm install
    echo   2. Run: npm start
    echo ========================================
) else (
    echo [NOT FOUND] Node.js is not in your PATH
    echo.
    echo ========================================
    echo POSSIBLE ISSUES:
    echo ========================================
    echo 1. Did you RUN the installer? (not just download)
    echo 2. Did you RESTART your computer after installing?
    echo 3. Did you close and reopen this terminal?
    echo.
    echo Checking common installation paths...
    echo.
    if exist "C:\Program Files\nodejs\node.exe" (
        echo [FOUND] Node.js is installed at: C:\Program Files\nodejs
        echo But it's not in your PATH. You may need to restart.
    ) else if exist "C:\Program Files (x86)\nodejs\node.exe" (
        echo [FOUND] Node.js is installed at: C:\Program Files (x86)\nodejs
        echo But it's not in your PATH. You may need to restart.
    ) else (
        echo [NOT FOUND] Node.js doesn't appear to be installed.
        echo.
        echo Please:
        echo 1. Go to: https://nodejs.org/
        echo 2. Download the LTS version
        echo 3. RUN the installer (not just download)
        echo 4. RESTART your computer
    )
)

echo.
pause

