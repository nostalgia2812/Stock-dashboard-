#!/bin/bash

# Stock Dashboard - Master Setup & Run Script
# This script sets up and runs both the backend (Flask) and frontend (React)

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Configuration
BACKEND_PORT=${BACKEND_PORT:-5000}
FRONTEND_PORT=${FRONTEND_PORT:-3000}
PYTHON_VERSION="3.9"
NODE_VERSION="16"

# Logging functions
log_info() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

log_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

log_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

log_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Help menu
show_help() {
    cat << EOF
Stock Dashboard - Master Setup & Run Script

Usage: ./run.sh [COMMAND] [OPTIONS]

Commands:
    setup       Setup the project (install dependencies)
    dev         Run development servers (default)
    build       Build the project for production
    clean       Clean all generated files and caches
    stop        Stop running services
    help        Show this help message

Options:
    --backend-port PORT    Backend port (default: 5000)
    --frontend-port PORT   Frontend port (default: 3000)
    --no-browser          Don't open browser on startup
    --docker              Use Docker for deployment

Examples:
    ./run.sh setup
    ./run.sh dev --backend-port 8000
    ./run.sh build
    ./run.sh clean

EOF
}

# Check system requirements
check_requirements() {
    log_info "Checking system requirements..."
    
    # Check Python
    if ! command -v python3 &> /dev/null; then
        log_error "Python 3 is not installed. Please install Python 3.9 or higher."
        exit 1
    fi
    
    # Check Node.js
    if ! command -v node &> /dev/null; then
        log_error "Node.js is not installed. Please install Node.js 16 or higher."
        exit 1
    fi
    
    log_success "System requirements satisfied"
}

# Setup backend
setup_backend() {
    log_info "Setting up backend..."
    
    cd backend
    
    # Create virtual environment if it doesn't exist
    if [ ! -d "venv" ]; then
        log_info "Creating Python virtual environment..."
        python3 -m venv venv
    fi
    
    # Activate virtual environment
    source venv/bin/activate
    
    # Upgrade pip
    pip install --upgrade pip setuptools wheel
    
    # Install dependencies
    if [ -f "requirements.txt" ]; then
        log_info "Installing Python dependencies..."
        pip install -r requirements.txt
    else
        log_warning "requirements.txt not found. Installing essentials..."
        pip install flask yfinance python-dotenv
    fi
    
    cd ..
    log_success "Backend setup complete"
}

# Setup frontend
setup_frontend() {
    log_info "Setting up frontend..."
    
    cd frontend
    
    # Install dependencies
    if [ -f "package.json" ]; then
        log_info "Installing Node dependencies..."
        npm install
    else
        log_warning "package.json not found. Creating React app..."
        npx create-react-app .
    fi
    
    cd ..
    log_success "Frontend setup complete"
}

# Run backend
run_backend() {
    log_info "Starting backend server on port $BACKEND_PORT..."
    
    cd backend
    source venv/bin/activate
    
    export FLASK_APP=app.py
    export FLASK_ENV=development
    export FLASK_PORT=$BACKEND_PORT
    
    python -m flask run --port $BACKEND_PORT &
    BACKEND_PID=$!
    
    cd ..
    echo $BACKEND_PID > .backend.pid
    log_success "Backend server started (PID: $BACKEND_PID)"
}

# Run frontend
run_frontend() {
    log_info "Starting frontend server on port $FRONTEND_PORT..."
    
    cd frontend
    
    export REACT_APP_API_URL=http://localhost:$BACKEND_PORT
    export PORT=$FRONTEND_PORT
    
    npm start &
    FRONTEND_PID=$!
    
    cd ..
    echo $FRONTEND_PID > .frontend.pid
    log_success "Frontend server started (PID: $FRONTEND_PID)"
}

# Build for production
build_project() {
    log_info "Building project for production..."
    
    # Build backend
    log_info "Building backend..."
    cd backend
    source venv/bin/activate
    pip install -r requirements.txt
    cd ..
    
    # Build frontend
    log_info "Building frontend..."
    cd frontend
    npm install
    npm run build
    cd ..
    
    log_success "Build complete. Frontend ready in frontend/build/"
}

# Clean project
clean_project() {
    log_info "Cleaning project..."
    
    # Remove backend artifacts
    rm -rf backend/venv
    rm -rf backend/__pycache__
    rm -rf backend/.pytest_cache
    rm -rf backend/*.pyc
    rm -f .backend.pid
    
    # Remove frontend artifacts
    rm -rf frontend/node_modules
    rm -rf frontend/build
    rm -f frontend/package-lock.json
    rm -f .frontend.pid
    
    # Remove root artifacts
    rm -rf .coverage
    rm -rf .pytest_cache
    
    log_success "Clean complete"
}

# Stop services
stop_services() {
    log_info "Stopping services..."
    
    if [ -f .backend.pid ]; then
        BACKEND_PID=$(cat .backend.pid)
        if kill -0 $BACKEND_PID 2>/dev/null; then
            kill $BACKEND_PID
            log_success "Backend stopped"
        fi
        rm .backend.pid
    fi
    
    if [ -f .frontend.pid ]; then
        FRONTEND_PID=$(cat .frontend.pid)
        if kill -0 $FRONTEND_PID 2>/dev/null; then
            kill $FRONTEND_PID
            log_success "Frontend stopped"
        fi
        rm .frontend.pid
    fi
}

# Main execution
main() {
    local command=${1:-dev}
    
    case $command in
        setup)
            check_requirements
            setup_backend
            setup_frontend
            log_success "Setup complete! Run './run.sh dev' to start the application."
            ;;
        dev)
            check_requirements
            
            # Setup if not already done
            if [ ! -d "backend/venv" ] || [ ! -d "frontend/node_modules" ]; then
                setup_backend
                setup_frontend
            fi
            
            log_info "Starting development servers..."
            run_backend
            sleep 2
            run_frontend
            
            log_success "All services started!"
            log_info "Backend:  http://localhost:$BACKEND_PORT"
            log_info "Frontend: http://localhost:$FRONTEND_PORT"
            log_info "Press Ctrl+C to stop all services"
            
            # Wait for Ctrl+C
            wait
            ;;
        build)
            check_requirements
            build_project
            ;;
        clean)
            log_warning "This will remove all installed dependencies and build artifacts."
            read -p "Are you sure? (y/n) " -n 1 -r
            echo
            if [[ $REPLY =~ ^[Yy]$ ]]; then
                clean_project
            else
                log_info "Clean cancelled"
            fi
            ;;
        stop)
            stop_services
            ;;
        help|--help|-h)
            show_help
            ;;
        *)
            log_error "Unknown command: $command"
            show_help
            exit 1
            ;;
    esac
}

# Parse options
while [[ $# -gt 0 ]]; do
    case $1 in
        --backend-port)
            BACKEND_PORT="$2"
            shift 2
            ;;
        --frontend-port)
            FRONTEND_PORT="$2"
            shift 2
            ;;
        *)
            shift
            ;;
    esac
done

main "$@"
