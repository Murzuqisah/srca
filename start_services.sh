#!/bin/bash

# SRCA Service Startup Script
# Starts the FastAPI backend and Next.js frontend with consistent ports.

set -e

echo "🚀 Starting SRCA Services"
echo "========================="

if [ ! -f "README.md" ]; then
    echo "❌ Please run this script from the project root"
    exit 1
fi

if ! command -v python3 >/dev/null 2>&1; then
    echo "❌ Python 3 is required"
    exit 1
fi

if ! command -v node >/dev/null 2>&1; then
    echo "❌ Node.js is required"
    exit 1
fi

# Backend
echo "🐍 Starting backend..."
cd api

if [ ! -d "venv" ]; then
    python3 -m venv venv
fi

source venv/bin/activate
pip install -r requirements.txt >/dev/null

python main.py &
BACKEND_PID=$!

cd ..

# Frontend
echo "⚛️  Starting frontend..."
cd web

if [ ! -d "node_modules" ]; then
    npm install
fi

npm run dev &
FRONTEND_PID=$!

cd ..

echo ""
echo "✅ Services running:"
echo "- Frontend: http://localhost:3000"
echo "- Backend:  http://localhost:8000"
echo "- API Docs: http://localhost:8000/docs"
echo ""
echo "Press Ctrl+C to stop all services"

trap "echo ''; echo '🛑 Stopping services...'; kill $BACKEND_PID $FRONTEND_PID 2>/dev/null; exit 0" INT

wait
