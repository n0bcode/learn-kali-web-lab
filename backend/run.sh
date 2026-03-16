#!/bin/bash
# Script to run the backend server

echo "Starting backend server..."
cd "$(dirname "$0")"

if [ -d "venv" ]; then
    echo "Virtual environment found."
    # Run the server using the virtual environment's uvicorn
    ./venv/bin/uvicorn main:app --reload --host 0.0.0.0 --port 8000
else
    echo "Virtual environment not found. Please run setup script."
    exit 1
fi
