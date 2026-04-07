import sqlite3
from typing import List, Dict, Any


def execute_add_entry(conn: sqlite3.Connection, name: str, message: str) -> None:
    cursor = conn.cursor()

    # VULNERABLE: Direct insertion without any sanitization
    # Since this is Stored XSS, we store the raw payload
    cursor.execute(
        "INSERT INTO guestbook (name, message) VALUES (?, ?)", (name, message)
    )
    conn.commit()


def execute_get_entries(conn: sqlite3.Connection) -> List[Dict[str, Any]]:
    cursor = conn.cursor()

    cursor.execute(
        "SELECT id, name, message, created_at FROM guestbook ORDER BY id DESC"
    )
    entries = [dict(row) for row in cursor.fetchall()]
    return entries
