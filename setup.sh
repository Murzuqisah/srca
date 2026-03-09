#!/bin/bash
set -e

echo "Setting up SRCA project..."

# Install frontend dependencies
echo "Installing frontend dependencies..."
cd web && npm install && cd ..

echo "✓ Setup complete!"
echo ""
echo "To start the application:"
echo "  npm run dev    - Development mode"
echo "  npm start      - Production mode"
