#!/bin/bash

# Quick development server script
PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

echo " Starting SRCA Development Server..."

# Create venv if not exists
if [ ! -d "venv" ]; then
    echo " Creating virtual environment..."
    python3 -m venv venv
fi

# Install minimal dependencies
echo " Installing dependencies..."
./venv/bin/pip install -q fastapi uvicorn

# Start API with test data
echo " Starting API server..."
cd api
../venv/bin/python test_main.py &
API_PID=$!

# Wait for API to start
sleep 2

echo ""
echo " Development server running!"
echo " API: http://localhost:8000"
echo " API Docs: http://localhost:8000/docs"
echo ""
echo "Press Ctrl+C to stop..."

# Wait for interrupt
trap "kill $API_PID 2>/dev/null" EXIT
wait $API_PID
