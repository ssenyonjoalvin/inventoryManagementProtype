@echo off
echo ========================================
echo  DaWhite Inventory System - Builder
echo ========================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Node.js is not installed!
    echo.
    echo Please install Node.js from: https://nodejs.org/
    echo Download the LTS version and try again.
    echo.
    pause
    exit /b 1
)

echo [OK] Node.js is installed
node --version
npm --version
echo.
pause

REM Check if node_modules exists
if not exist "node_modules\" (
    echo [INFO] Installing dependencies...
    echo This may take a few minutes...
    echo.
    call npm install
    if %ERRORLEVEL% NEQ 0 (
        echo.
        echo [ERROR] Failed to install dependencies!
        pause
        exit /b 1
    )
    echo.
    echo [OK] Dependencies installed successfully!
    echo.
)

REM Check if icon.ico exists
if not exist "assets\icon.ico" (
    echo.
    echo ========================================
    echo  WARNING: Icon file missing!
    echo ========================================
    echo.
    echo The app needs a Windows icon file: assets\icon.ico
    echo.
    echo You have two options:
    echo.
    echo Option 1 - Create the icon (RECOMMENDED):
    echo   1. Go to: https://convertio.co/svg-ico/
    echo   2. Upload your assets\icon.svg file
    echo   3. Convert to ICO format (256x256)
    echo   4. Download and save as: assets\icon.ico
    echo   5. Run this script again
    echo.
    echo Option 2 - Build without custom icon:
    echo   Press any key to continue building with default icon
    echo.
    pause
)

echo.
echo ========================================
echo  Building Windows Installer...
echo ========================================
echo.
echo This will take 3-5 minutes.
echo Please wait...
echo.

call npm run build-win

if %ERRORLEVEL% EQ 0 (
    echo.
    echo ========================================
    echo  BUILD SUCCESSFUL!
    echo ========================================
    echo.
    echo Your installer is ready in the 'dist' folder:
    echo.
    dir dist\*.exe /b 2>nul
    echo.
    echo You can now:
    echo - Install the app on this computer
    echo - Share the installer with others
    echo - Copy to other Windows computers
    echo.
    echo The installer includes everything needed to run the app.
    echo.
) else (
    echo.
    echo ========================================
    echo  BUILD FAILED!
    echo ========================================
    echo.
    echo Please check the error messages above.
    echo.
    echo Common solutions:
    echo - Make sure all files are present
    echo - Try deleting node_modules and running: npm install
    echo - Check that you have write permissions to this folder
    echo.
)

pause

