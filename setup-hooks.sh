#!/bin/bash

# Setup script for SRCA development environment
echo " Setting up SRCA development environment..."

# Configure git hooks
echo " Configuring git hooks..."
git config core.hooksPath .githooks
chmod +x .githooks/pre-commit
chmod +x .githooks/commit-msg

# Install pre-commit (optional)
if command -v pre-commit &> /dev/null; then
    echo " Installing pre-commit hooks..."
    pre-commit install
else
    echo "  pre-commit not found. Install with: pip install pre-commit"
fi

# Install Python linting tools
echo " Installing Python linting tools..."
cd api
if [ -d "venv" ]; then
    source venv/bin/activate
fi
pip install black flake8 isort
cd ..

# Install JavaScript linting tools
echo " Installing JavaScript linting tools..."
cd web
npm install eslint prettier eslint-plugin-react eslint-plugin-react-hooks
cd ..

echo " Development environment setup complete!"
echo ""
echo " Available commands:"
echo "  make lint       - Run all linters"
echo "  make format     - Format all code"
echo "  make lint-fix   - Fix all linting issues"
echo ""
echo " Git hooks are now active - linting will run automatically on commit!"
