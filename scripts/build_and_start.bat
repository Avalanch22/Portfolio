@echo off
REM ------------------------------------------------------------------------------
REM Windows One-Click Build and Start Script
REM ------------------------------------------------------------------------------

cd /d "%~dp0\.."

echo ========================================================
echo Portfolio Build and Start (Production Mode)
echo ========================================================
echo Working directory: %cd%
echo.

echo Step 1/2: Building project...
call npm run build
if %ERRORLEVEL% NEQ 0 (
    echo.
    echo Build failed with error code %ERRORLEVEL%.
    pause
    exit /b %ERRORLEVEL%
)

echo.
echo ========================================================
echo Build succeeded! Starting server...
echo Local URL: http://localhost:3000
echo Press Ctrl + C to stop the server.
echo ========================================================
echo.

call npm run start
pause
