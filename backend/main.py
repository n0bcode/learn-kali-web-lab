from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers import sqli, cmdi, lfi, xss, containers

app = FastAPI(title="Kali Web Lab - Vulnerable Backend")

# Allow CORS for the React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify the exact origin
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(sqli.router, prefix="/api/sqli", tags=["SQL Injection"])
app.include_router(cmdi.router, prefix="/api/cmdi", tags=["Command Injection"])
app.include_router(lfi.router, prefix="/api/lfi", tags=["Local File Inclusion"])
app.include_router(xss.router, prefix="/api/xss", tags=["Cross-Site Scripting"])
app.include_router(containers.router, prefix="/api/containers", tags=["Container Orchestration"])

@app.get("/")
def read_root():
    return {"message": "Welcome to the Vulnerable Backend API"}
