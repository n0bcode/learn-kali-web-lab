from fastapi import FastAPI
import os
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from fastapi.staticfiles import StaticFiles
from routers import sqli, cmdi, lfi, xss, containers, idor, ssrf
from database import init_db

app = FastAPI(title="Kali Web Lab - Vulnerable Backend")


@app.on_event("startup")
async def startup_event():
    init_db()


# Allow CORS for the React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify the exact origin
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.exception_handler(Exception)
async def generic_exception_handler(request, exc):
    return JSONResponse(
        status_code=500,
        content={"message": f"An unexpected error occurred: {exc}"},
    )


# API Routers
app.include_router(sqli.router, prefix="/api/sqli", tags=["SQL Injection"])
app.include_router(cmdi.router, prefix="/api/cmdi", tags=["Command Injection"])
app.include_router(lfi.router, prefix="/api/lfi", tags=["Local File Inclusion"])
app.include_router(xss.router, prefix="/api/xss", tags=["Cross-Site Scripting"])
app.include_router(
    containers.router,
    prefix="/api/containers",
    tags=["Container Orchestration"],
)
app.include_router(
    idor.router,
    prefix="/api/idor",
    tags=["Insecure Direct Object Reference"],
)
app.include_router(
    ssrf.router,
    prefix="/api/ssrf",
    tags=["SSRF"],
)

# Mount frontend only if the 'static' directory exists (for production/docker)
if os.path.isdir("static"):
    app.mount("/", StaticFiles(directory="static", html=True), name="static")
