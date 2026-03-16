#!/bin/bash
# Script to start both backend and frontend for development

# Make scripts executable
chmod +x ./backend/run.sh
chmod +x ./run-frontend-dev.sh

# Check if gnome-terminal is available
if command -v gnome-terminal &> /dev/null
then
    echo "Starting services in new terminal tabs..."
    gnome-terminal --tab --title="Backend" --working-directory="$(pwd)/backend" -- bash -c "./run.sh; exec bash"
    gnome-terminal --tab --title="Frontend" --working-directory="$(pwd)" -- bash -c "./run-frontend-dev.sh; exec bash"
else
    echo "gnome-terminal not found. Starting services in the background."
    echo "Starting backend..."
    (cd backend && ./run.sh) &
    BACKEND_PID=$!
    sleep 5 # Give backend some time to start

    echo "Starting frontend..."
    ./run-frontend-dev.sh &
    FRONTEND_PID=$!

    echo "Backend and Frontend are running in the background."
    echo "Backend PID: $BACKEND_PID"
    echo "Frontend PID: $FRONTEND_PID"
    echo "Use 'kill $BACKEND_PID $FRONTEND_PID' to stop them."
fi
