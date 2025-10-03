#!/bin/bash

# Trail Marker VS Code Extension Setup Script

echo "Setting up Trail Marker VS Code Extension..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "Node.js is not installed. Please install Node.js first:"
    echo "1. Visit https://nodejs.org/"
    echo "2. Download and install the LTS version"
    echo "3. Run this script again"
    exit 1
fi

# Check if npm is available
if ! command -v npm &> /dev/null; then
    echo "npm is not available. Please ensure Node.js is properly installed."
    exit 1
fi

# Install dependencies
echo "Installing dependencies..."
npm install

# Compile TypeScript
echo "Compiling TypeScript..."
npm run compile

echo "Setup complete! You can now:"
echo "1. Open this folder in VS Code"
echo "2. Press F5 to run the extension in a new Extension Development Host window"
echo "3. Or package the extension using 'vsce package' (if you have vsce installed)"
