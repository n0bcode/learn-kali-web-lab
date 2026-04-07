from fastapi import APIRouter, Form, Depends
from database import get_db
import sqlite3
from services.vulnerable_xss_service import (
    execute_add_entry,
    execute_get_entries,
)

router = APIRouter()


@router.post(
    "/guestbook",
    summary="Add a Guestbook Entry",
    description="Adds a new entry to the guestbook. This endpoint is vulnerable to Stored Cross-Site Scripting (XSS) as it does not sanitize user input.",
)
def add_entry(
    name: str = Form(...),
    message: str = Form(...),
    conn: sqlite3.Connection = Depends(get_db),
):
    execute_add_entry(conn, name, message)
    return {"success": True, "message": "Entry added successfully"}


@router.get(
    "/guestbook",
    summary="Get Guestbook Entries",
    description="Retrieves all guestbook entries. The frontend is expected to render the content unsanitized, making it vulnerable to Stored XSS.",
)
def get_entries(conn: sqlite3.Connection = Depends(get_db)):
    entries = execute_get_entries(conn)

    # VULNERABLE: We return raw HTML directly. The frontend must intentionally
    # use dangerouslySetInnerHTML to render this unescaped content.
    return {"success": True, "entries": entries}
