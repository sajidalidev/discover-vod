#!/bin/bash

echo "========================================="
echo "PlateVision AI - Quick Start"
echo "========================================="
echo ""

# Check if virtual environment exists
if [ ! -d "venv" ]; then
    echo "Creating virtual environment..."
    python3 -m venv venv
    echo "Virtual environment created!"
    echo ""
fi

# Activate virtual environment
echo "Activating virtual environment..."
source venv/bin/activate

# Check if requirements are installed
if [ ! -f "venv/.installed" ]; then
    echo "Installing dependencies (this may take a few minutes)..."
    pip install -r requirements.txt
    touch venv/.installed
    echo "Dependencies installed!"
    echo ""
fi

# Start the server
echo "Starting PlateVision AI Backend Server..."
echo ""
python server.py
