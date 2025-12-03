#!/bin/bash

# Kill existing processes
pkill -f "next\|python\|node" 2>/dev/null || true
sleep 2

# Start backend
cd api
python main_simple.py &
BACKEND_PID=$!

# Wait for backend to start
sleep 3

# Start frontend
cd ../web
npm run dev &
FRONTEND_PID=$!

echo "Backend PID: $BACKEND_PID"
echo "Frontend PID: $FRONTEND_PID"
echo "Backend: http://localhost:8000"
echo "Frontend: http://localhost:3000"

# Wait for user input to stop
read -p "Press Enter to stop servers..."

# Kill processes
kill $BACKEND_PID $FRONTEND_PID 2>/dev/null || true
pkill -f "next\|python\|node" 2>/dev/null || true
