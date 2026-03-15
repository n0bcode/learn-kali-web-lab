# Kali Web Lab - Full Stack Environment

This project has been upgraded to include a **Python FastAPI Backend** that provides intentionally vulnerable targets (SQLi, XSS, Command Injection, LFI) for realistic penetration testing practice.

## Prerequisites
- Node.js (v16+)
- Python 3.8+

## How to Run

You need to run BOTH the Frontend (React) and the Backend (Python) for the Interactive Labs to work.

### 1. Start the Python Backend
Open a terminal and run:
```bash
cd backend
source venv/bin/activate
# If dependencies are missing: pip install -r requirements.txt
uvicorn main:app --port 8000 --reload
```
The vulnerable API will be running on `http://localhost:8000`.

### 2. Start the React Frontend
Open a new terminal and run:
```bash
npm install
npm run dev
```
The frontend will be running on `http://localhost:5173`.

## Interactive Labs
Navigate to the "Labs" section in the web interface and click **Open Interactive Lab Environment** on any lab to practice exploiting real vulnerabilities!
