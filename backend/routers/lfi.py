import os
from fastapi import APIRouter, HTTPException
from fastapi.responses import PlainTextResponse

router = APIRouter()

# Vulnerable directory (files that user should normally access)
BASE_DIR = os.path.join(os.path.dirname(os.path.dirname(__file__)), "public_files")

# Ensure base dir exists
os.makedirs(BASE_DIR, exist_ok=True)
with open(os.path.join(BASE_DIR, "about.txt"), "w") as f:
    f.write(
        "Welcome to Kali Web Lab!\nThis is a vulnerable platform for educational purposes."
    )


@router.get(
    "/read",
    summary="Read a File",
    description="Reads the content of a specified file from the server. This endpoint is vulnerable to Local File Inclusion (LFI) and Path Traversal.",
)
def vulnerable_read_file(file: str):
    # VULNERABLE: Path Traversal / Local File Inclusion
    # No path sanitization, allows ../
    filepath = os.path.join(BASE_DIR, file)

    try:
        with open(filepath, "r") as f:
            content = f.read()
            return PlainTextResponse(content=content)
    except FileNotFoundError:
        raise HTTPException(status_code=404, detail=f"File not found: {filepath}")
