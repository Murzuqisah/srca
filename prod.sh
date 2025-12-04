#!/bin/bash

# SRCA Production Build & Test Script
set -e

echo "🏗️ Building SRCA for Production"
echo "==============================="

# Check prerequisites
if ! command -v python3 &> /dev/null; then
    echo "❌ Python 3 is required"
    exit 1
fi

if ! command -v node &> /dev/null; then
    echo "❌ Node.js is required"
    exit 1
fi

# Build backend
echo "🐍 Setting up backend..."
cd api

if [ ! -d "venv" ]; then
    python3 -m venv venv
fi

source venv/bin/activate
pip install --upgrade pip
pip install -r requirements.txt

echo "Starting backend server..."
python main.py &
BACKEND_PID=$!

cd ..

# Build frontend
echo "⚛️ Building frontend..."
cd web

if [ ! -d "node_modules" ]; then
    npm install
fi

echo "Building production bundle..."
npm run build

echo "Starting production server..."
npm start &
FRONTEND_PID=$!

cd ..

echo ""
echo "🎉 SRCA Production Build Complete!"
echo "================================="
echo "📱 Frontend: http://localhost:3000"
echo "🔧 Backend:  http://localhost:8000"
echo "📚 API Docs: http://localhost:8000/docs"
echo ""
echo "Press Ctrl+C to stop all services"

# Cleanup on exit
trap "echo ''; echo '🛑 Stopping services...'; kill $BACKEND_PID $FRONTEND_PID 2>/dev/null; exit 0" INT

wait