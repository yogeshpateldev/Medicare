@echo off
setlocal
title Medicare AI - Management Console

:menu
cls
echo ===================================================
echo      MEDICARE AI - HEALTHCARE PLATFORM MANAGER
echo ===================================================
echo.
echo  [1] First Time Setup (Install Deps + Setup DB)
echo  [2] Start Application (Dev Mode)
echo  [3] Start MongoDB Service Only
echo  [4] Reset & Seed Database (Clean State)
echo  [5] Test Database Connection
echo  [6] Create Admin User
echo  [7] Exit
echo.
echo ===================================================
set /p choice="Select an option (1-7): "

if "%choice%"=="1" goto setup
if "%choice%"=="2" goto start_app
if "%choice%"=="3" goto start_mongo
if "%choice%"=="4" goto seed_db
if "%choice%"=="5" goto test_db
if "%choice%"=="6" goto create_admin
if "%choice%"=="7" goto exit

goto menu

:setup
cls
echo ===================================================
echo          INITIAL PROJECT SETUP
echo ===================================================
echo.
echo Step 1: Installing Dependencies...
if not exist "logs" mkdir logs
call npm install --legacy-peer-deps
if %errorlevel% neq 0 (
    echo npm install failed. Trying with --force...
    call npm install --force
)

echo.
echo Step 2: Starting MongoDB...
net start MongoDB 2>nul
if %errorlevel% equ 0 (
    echo MongoDB service started.
) else (
    if %errorlevel% equ 2 (
        echo MongoDB is already running.
    ) else (
        echo WARNING: Failed to start MongoDB. Please start it manually if not running.
    )
)

echo.
echo Step 3: Seeding Database...
node seed-database.js

echo.
echo ===================================================
echo Setup Complete!
echo ===================================================
pause
goto menu

:start_app
cls
echo ===================================================
echo          STARTING APPLICATION
echo ===================================================
echo.
echo verifying database connection...
node test-connection.js
if %errorlevel% neq 0 (
    echo WARNING: Database seems unreachable. Starting MongoDB...
    net start MongoDB 2>nul
)
echo.
echo Starting Next.js Server...
echo Open http://localhost:3000 in your browser.
echo Press Ctrl+C to stop.
echo.
npm run dev -- -p 3000
pause
goto menu

:start_mongo
cls
echo Starting MongoDB Service...
net start MongoDB
pause
goto menu

:seed_db
cls
echo ===================================================
echo          RESETTING DATABASE
echo ===================================================
echo.
echo This will clear existing data and re-seed from sample files.
echo.
node seed-database.js
pause
goto menu

:test_db
cls
echo Testing Database Connection...
node test-connection.js
pause
goto menu

:create_admin
cls
echo ===================================================
echo          CREATE ADMIN USER
echo ===================================================
node create-admin.js
pause
goto menu

:exit
endlocal
exit
