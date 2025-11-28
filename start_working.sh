#!/bin/bash

echo "🚀 Starting SRCA Development Environment"

# Kill existing processes
pkill -f "python\|next\|node" 2>/dev/null || true
lsof -ti:8000 -ti:3000 -ti:3001 | xargs kill -9 2>/dev/null || true
sleep 2

# Start backend
echo "📡 Starting Backend API..."
cd api
python main.py &
BACKEND_PID=$!
cd ..

# Wait for backend
sleep 3

# Test backend
if curl -s http://localhost:8000/health > /dev/null; then
    echo "✅ Backend running at http://localhost:8000"
else
    echo "❌ Backend failed to start"
fi

# Start frontend
echo "🌐 Starting Frontend..."
cd web
npm run dev &
FRONTEND_PID=$!
cd ..

# Wait for frontend
sleep 5

echo ""
echo "🎉 SRCA is running!"
echo "📱 Frontend: http://localhost:3000 (or 3001 if 3000 is busy)"
echo "🔧 Backend API: http://localhost:8000"
echo "📚 API Docs: http://localhost:8000/docs"
echo ""
echo "Press Ctrl+C to stop all services"

# Wait for interrupt
trap 'echo "🛑 Stopping services..."; kill $BACKEND_PID $FRONTEND_PID 2>/dev/null; pkill -f "python\|next\|node" 2>/dev/null; exit 0' INT

wait
