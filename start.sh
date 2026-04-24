#!/bin/bash

echo "========================================"
echo "Medicare AI - Setup Script (Linux/Mac)"
echo "========================================"
echo ""

echo "Step 1: Installing dependencies..."
echo ""

# Create logs directory
mkdir -p logs

# Try npm install with legacy peer deps
echo "Attempting npm install..."
npm install --legacy-peer-deps

if [ $? -ne 0 ]; then
    echo "npm install failed. Trying with --force..."
    npm install --force
fi

echo ""
echo "========================================"
echo "Setup complete! Starting development server..."
echo "========================================"
echo ""
echo "Open http://localhost:3000 in your browser"
echo "Press Ctrl+C to stop the server"
echo ""

npm run dev
