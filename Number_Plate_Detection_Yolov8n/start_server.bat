@echo off
echo =========================================
echo PlateVision AI - Quick Start
echo =========================================
echo.

REM Check if virtual environment exists
if not exist "venv" (
    echo Creating virtual environment...
    python -m venv venv
    echo Virtual environment created!
    echo.
)

REM Activate virtual environment
echo Activating virtual environment...
call venv\Scripts\activate.bat

REM Check if requirements are installed
if not exist "venv\.installed" (
    echo Installing dependencies (this may take a few minutes)...
    pip install -r requirements.txt
    type nul > venv\.installed
    echo Dependencies installed!
    echo.
)

REM Start the server
echo Starting PlateVision AI Backend Server...
echo.
python server.py

pause
