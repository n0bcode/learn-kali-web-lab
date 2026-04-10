# Kali Web Lab

![Kali Web Lab Dashboard](docs/images/index.png)

**Kali Web Lab** is an interactive security learning platform designed to provide hands-on experience with popular Kali Linux tools and common web vulnerabilities. Built as a full-stack environment with a modern React frontend and a Python FastAPI backend, it offers a safe, type-safe, and highly polished environment for security education, penetration testing practice, and lab orchestration.

## ✨ Key Features

- **Extensive Tools Database:** Explore over 130+ documented Kali Linux tools, complete with common commands, usage instructions, and practical examples.
- **Interactive Vulnerability Labs:** Get hands-on practice with OWASP Top 10 vulnerabilities, including SQL Injection (SQLi), Cross-Site Scripting (XSS), Command Injection, Local File Inclusion (LFI), and more, in a fully interactive, controlled lab setting natively built into the Python backend.
- **Modern UI/UX:** Enjoy a highly polished, content-focused design system built with Tailwind CSS v4 and a custom atomic UI kit featuring beautifully crafted Cards, Badges, and Buttons.
- **Command Palette (⌘K):** Navigate at lightning speed with a Raycast-like global search and command execution interface.
- **Dynamic Theming:** Seamlessly switch between multiple visual experiences using CSS variables: Default (Dark) mode, Light mode, and a retro Hacker (Terminal) theme.
- **Type-Safe Architecture:** Engineered for maximum reliability, the platform has been completely refactored from a monolithic JSON database into over 100 individual, strictly-typed TypeScript modules.
- **Docker Orchestration:** Spin up isolated Docker instances of complex vulnerable applications (like DVWA, Juice Shop) directly from the React frontend, get assigned a specific local port, and start hacking.

## 🚀 Tech Stack

- **Frontend:** React, TypeScript, Vite, Tailwind CSS v4, Lucide React, Framer Motion, React Markdown
- **Backend:** Python 3.8+, FastAPI, Uvicorn
- **Orchestration:** Docker, docker-py

## 🛠️ Getting Started / Installation

You need to run BOTH the Frontend (React) and the Backend (Python) for the Interactive Labs to work.

### Prerequisites

- Node.js (v16+)
- Python (3.8+)
- Docker (Required for Container Orchestration Labs)

### 1. Start the Python Backend

Open a terminal and run:

```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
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

---

**⚠️ Disclaimer:** This project contains intentionally vulnerable endpoints and configurations for educational purposes. Do not deploy this application in a production environment.
