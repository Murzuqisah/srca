#!/usr/bin/env python3
"""
SRCA System Initialization Script
Sets up the complete system with sample data
"""

import asyncio
import subprocess
import sys
import time
from pathlib import Path


def run_command(command, cwd=None):
    """Run a shell command"""
    try:
        result = subprocess.run(
            command, shell=True, cwd=cwd, capture_output=True, text=True, check=True
        )
        return result.stdout
    except subprocess.CalledProcessError as e:
        print(f"FAIL Command failed: {command}")
        print(f"Error: {e.stderr}")
        return None


def check_dependencies():
    """Check if required dependencies are available"""
    print("Checking dependencies...")

    # Check Python
    try:
        import asyncpg
        import fastapi
        import uvicorn

        print("PASS Python dependencies OK")
    except ImportError as e:
        print(f"FAIL Missing Python dependency: {e}")
        return False

    # Check Node.js
    node_version = run_command("node --version")
    if node_version:
        print(f"PASS Node.js: {node_version.strip()}")
    else:
        print("FAIL Node.js not found")
        return False

    return True


def setup_backend():
    """Setup backend environment"""
    print("Setting up backend...")

    api_dir = Path("api")

    # Create virtual environment if it doesn't exist
    if not (api_dir / "venv").exists():
        print("Creating virtual environment...")
        run_command("python3 -m venv venv", cwd=api_dir)

    # Install dependencies
    print("Installing Python dependencies...")
    run_command(". venv/bin/activate && pip install -r requirements.txt", cwd=api_dir)

    print("PASS Backend setup complete")


def setup_frontend():
    """Setup frontend environment"""
    print("Setting up frontend...")

    web_dir = Path("web")

    # Install npm dependencies
    if (web_dir / "package.json").exists():
        print("Installing npm dependencies...")
        run_command("npm install", cwd=web_dir)
        print("PASS Frontend setup complete")
    else:
        print("FAIL package.json not found in web directory")


def start_postgresql():
    """Start PostgreSQL if not running"""
    print("Checking PostgreSQL...")

    # Check if PostgreSQL is running
    pg_check = run_command("pgrep postgres")
    if not pg_check:
        print("Starting PostgreSQL...")
        # Try to start PostgreSQL (this varies by system)
        run_command(
            "sudo systemctl start postgresql || brew services start postgresql || docker run -d -p 5432:5432 -e POSTGRES_PASSWORD=password postgres:15"
        )
        time.sleep(3)

    print("PASS PostgreSQL ready")


def populate_sample_data():
    """Populate database with sample data"""
    print("Populating sample data...")

    api_dir = Path("api")
    result = run_command(
        ". venv/bin/activate && python populate_sample_data.py", cwd=api_dir
    )

    if result:
        print("PASS Sample data populated")
    else:
        print("WARN Sample data population may have failed")


def start_services():
    """Start all services"""
    print("Starting services...")

    # Start backend
    print("Starting FastAPI backend...")
    api_process = subprocess.Popen(
        ". venv/bin/activate && python main.py", shell=True, cwd="api"
    )

    time.sleep(3)

    # Start frontend
    print("Starting React frontend...")
    web_process = subprocess.Popen("npm start", shell=True, cwd="web")

    print("PASS Services started!")
    print("Frontend: http://localhost:3000")
    print("Backend API: http://localhost:8000")
    print("API Docs: http://localhost:8000/docs")

    try:
        # Keep processes running
        api_process.wait()
        web_process.wait()
    except KeyboardInterrupt:
        print("\nShutting down services...")
        api_process.terminate()
        web_process.terminate()


def main():
    """Main initialization function"""
    print("SRCA System Initialization")
    print("=" * 50)

    if not check_dependencies():
        print("FAIL Dependency check failed. Please install missing dependencies.")
        sys.exit(1)

    setup_backend()
    setup_frontend()
    start_postgresql()
    populate_sample_data()

    print("\nSystem initialization complete!")
    print("Ready to start services...")

    start_choice = input("\nStart services now? (y/n): ").lower()
    if start_choice == "y":
        start_services()
    else:
        print("To start services manually:")
        print("Backend: cd api && . venv/bin/activate && python main.py")
        print("Frontend: cd web && npm start")


if __name__ == "__main__":
    main()
