#!/bin/bash
set -e

echo "Running SRCA tests..."
echo ""

# Frontend tests
echo "Running frontend tests..."
cd web && npm test -- --watchAll=false --passWithNoTests
cd ..

echo ""
echo "✓ All tests passed!"
