from fastapi import APIRouter, Form, Depends
from database import get_db
import sqlite3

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
    cursor = conn.cursor()

    # VULNERABLE: Direct insertion without any sanitization
    # Since this is Stored XSS, we store the raw payload
    cursor.execute(
        "INSERT INTO guestbook (name, message) VALUES (?, ?)", (name, message)
    )
    conn.commit()
    return {"success": True, "message": "Entry added successfully"}


@router.get(
    "/guestbook",
    summary="Get Guestbook Entries",
    description="Retrieves all guestbook entries. The frontend is expected to render the content unsanitized, making it vulnerable to Stored XSS.",
)
def get_entries(conn: sqlite3.Connection = Depends(get_db)):
    cursor = conn.cursor()

    cursor.execute(
        "SELECT id, name, message, created_at FROM guestbook ORDER BY id DESC"
    )
    entries = [dict(row) for row in cursor.fetchall()]

    # VULNERABLE: We return raw HTML directly. The frontend must intentionally
    # use dangerouslySetInnerHTML to render this unescaped content.
    return {"success": True, "entries": entries}
