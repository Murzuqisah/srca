#!/bin/bash
set -e

echo "Setting up SRCA..."

# Install root dependencies
echo "Installing root dependencies..."
npm install

# Install frontend dependencies
echo "Installing frontend dependencies..."
cd web && npm install && cd ..

echo ""
echo "✓ Setup complete!"
echo ""
echo "Quick start:"
echo "  npm run dev    - Development mode"
echo "  npm start      - Production mode"
echo "  npm test       - Run tests"
