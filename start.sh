#!/bin/bash

# Smart Rural Connectivity Assist - Startup Script
set -e

PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
VENV_DIR="$PROJECT_DIR/.venv"
API_DIR="$PROJECT_DIR/api"
WEB_DIR="$PROJECT_DIR/web"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

log() {
    echo -e "${GREEN}[SRCA]${NC} $1"
}

warn() {
    echo -e "${YELLOW}[WARN]${NC} $1"
}

error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

info() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

# Check if virtual environment exists
check_venv() {
    if [ ! -d "$VENV_DIR" ]; then
        log "Creating virtual environment..."
        python3 -m venv "$VENV_DIR"
    fi
}

# Install dependencies
install_dependencies() {
    log "Installing API dependencies..."
    "$VENV_DIR/bin/pip" install -q fastapi uvicorn asyncpg sqlalchemy alembic psycopg2-binary redis httpx pytest pytest-asyncio python-dotenv

    if [ -d "$WEB_DIR" ]; then
        log "Installing web dependencies..."
        cd "$WEB_DIR"
        if [ ! -d "node_modules" ]; then
            npm install --silent
        fi
        cd "$PROJECT_DIR"
    fi
}

# Start PostgreSQL
start_postgresql() {
    log "Starting PostgreSQL..."
    
    # # Try Docker first
    # if command -v docker &> /dev/null; then
    #     if ! docker ps | grep -q srca-postgres; then
    #         if docker ps -a | grep -q srca-postgres; then
    #             docker start srca-postgres
    #         else
    #             docker run -d --name srca-postgres -p 5432:5432 -e POSTGRES_DB=srca -e POSTGRES_USER=srca -e POSTGRES_PASSWORD=srca postgres:15 2>/dev/null || {
    #                 warn "Docker not available or permission denied"
    #                 return 1
    #             }
    #         fi
    #     fi
    #     log "PostgreSQL running on Docker"
    #     return 0
    # fi
    
    # Try system service
    if command -v systemctl &> /dev/null; then
        sudo systemctl start postgresql 2>/dev/null && {
            log "PostgreSQL system service started"
            return 0
        }
    fi
    
    warn "PostgreSQL not available - using mock data"
    return 1
}

# Start Redis
start_redis() {
    log "Starting Redis..."
    
    # Try Docker first
    if command -v docker &> /dev/null; then
        if ! docker ps | grep -q srca-redis; then
            if docker ps -a | grep -q srca-redis; then
                docker start srca-redis
            else
                docker run -d --name srca-redis -p 6379:6379 redis:7-alpine 2>/dev/null || {
                    warn "Redis Docker not available"
                    return 1
                }
            fi
        fi
        log "Redis running on Docker"
        return 0
    fi
    
    warn "Redis not available - caching disabled"
    return 1
}

# Start API server
start_api() {
    log "Starting API server..."
    cd "$API_DIR"
    
    # Check if PostgreSQL is available
    if ! nc -z localhost 5432 2>/dev/null; then
        warn "PostgreSQL not available, using test server"
        "$VENV_DIR/bin/python" tests/test_main.py &
    else
        info "Starting modular API server"
        "$VENV_DIR/bin/python" main.py &
    fi
    
    API_PID=$!
    echo $API_PID > "$PROJECT_DIR/.api.pid"
    
    # Wait for API to start with retry mechanism
    local max_attempts=10
    local attempt=1
    local wait_time=2
    
    while [ $attempt -le $max_attempts ]; do
        sleep $wait_time
        if curl -s http://localhost:8000/health > /dev/null 2>&1; then
            log "API server started successfully on http://localhost:8000"
            return 0
        elif curl -s http://localhost:8000/ > /dev/null 2>&1; then
            log "API server started successfully on http://localhost:8000 (health endpoint not available)"
            return 0
        fi
        
        info "Waiting for API server... (attempt $attempt/$max_attempts)"
        attempt=$((attempt + 1))
        wait_time=$((wait_time + 1))
    done
    
    error "API server failed to start after $max_attempts attempts"
    return 1
    
    cd "$PROJECT_DIR"
}

# Start web server
start_web() {
    if [ ! -d "$WEB_DIR" ]; then
        warn "Web directory not found, skipping web server"
        return 0
    fi
    
    log "Starting web server..."
    cd "$WEB_DIR"
    
    npm start &
    WEB_PID=$!
    echo $WEB_PID > "$PROJECT_DIR/.web.pid"
    
    log "Web server starting on http://localhost:3000"
    cd "$PROJECT_DIR"
}

# Stop all services
stop_services() {
    log "Stopping services..."
    
    # Stop API
    if [ -f "$PROJECT_DIR/.api.pid" ]; then
        kill $(cat "$PROJECT_DIR/.api.pid") 2>/dev/null || true
        rm -f "$PROJECT_DIR/.api.pid"
    fi
    
    # Stop Web
    if [ -f "$PROJECT_DIR/.web.pid" ]; then
        kill $(cat "$PROJECT_DIR/.web.pid") 2>/dev/null || true
        rm -f "$PROJECT_DIR/.web.pid"
    fi
    
    # Stop Docker containers
    if command -v docker &> /dev/null; then
        docker stop srca-postgres srca-redis 2>/dev/null || true
    fi
    
    log "All services stopped"
}

# Run tests
run_tests() {
    log "Running tests..."
    
    # API tests
    if [ -d "$API_DIR/tests" ]; then
        cd "$API_DIR"
        "$VENV_DIR/bin/python" -m pytest tests/ -v --tb=short
        cd "$PROJECT_DIR"
    fi
    
    # Web tests
    if [ -d "$WEB_DIR" ] && [ -f "$WEB_DIR/package.json" ]; then
        cd "$WEB_DIR"
        npm test -- --watchAll=false --coverage=false
        cd "$PROJECT_DIR"
    fi
}

# Show status
show_status() {
    info "=== SRCA Service Status ==="
    
    # API Status - consolidated check
    if curl -s http://localhost:8000/health > /dev/null 2>&1 || curl -s http://localhost:8000/ > /dev/null 2>&1; then
        echo -e "API Server: ${GREEN}Running${NC} (http://localhost:8000)"
        echo -e "API Docs: ${GREEN}Available${NC} (http://localhost:8000/docs)"
    else
        echo -e "API Server: ${RED}Not Running${NC}"
    fi
    
    # Web Status
    if curl -s http://localhost:3000 > /dev/null 2>&1; then
        echo -e "Web App: ${GREEN}Running${NC} (http://localhost:3000)"
    else
        echo -e "Web App: ${RED}Not Running${NC}"
    fi
    
    # PostgreSQL Status
    if nc -z localhost 5432 2>/dev/null; then
        echo -e "PostgreSQL: ${GREEN}Running${NC} (localhost:5432)"
    else
        echo -e "PostgreSQL: ${RED}Not Running${NC}"
    fi
    
    # Redis Status
    if nc -z localhost 6379 2>/dev/null; then
        echo -e "Redis: ${GREEN}Running${NC} (localhost:6379)"
    else
        echo -e "Redis: ${RED}Not Running${NC}"
    fi
}

# Main function
main() {
    case "${1:-start}" in
        "start")
            log "Starting Smart Rural Connectivity Assist..."
            check_venv
            install_dependencies
            start_postgresql
            start_redis
            start_api
            start_web
            
            echo ""
            show_status
            echo ""
            log "All services started! Press Ctrl+C to stop."
            
            # Wait for interrupt
            trap stop_services EXIT
            wait
            ;;
        "stop")
            stop_services
            ;;
        "status")
            show_status
            ;;
        "test")
            check_venv
            install_dependencies
            run_tests
            ;;
        "clean")
            stop_services
            log "Cleaning up..."
            rm -rf "$VENV_DIR"
            rm -rf "$WEB_DIR/node_modules" 2>/dev/null || true
            docker rm -f srca-postgres srca-redis 2>/dev/null || true
            log "Cleanup complete"
            ;;
        *)
            echo "Usage: $0 {start|stop|status|test|clean}"
            echo ""
            echo "Commands:"
            echo "  start  - Start all services (default)"
            echo "  stop   - Stop all services"
            echo "  status - Show service status"
            echo "  test   - Run all tests"
            echo "  clean  - Clean up all data and dependencies"
            exit 1
            ;;
    esac
}

main "$@"
