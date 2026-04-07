import sqlite3
from typing import Dict, Any, Tuple, List, Optional


def execute_vulnerable_login(
    conn: sqlite3.Connection, username: str, password: str
) -> Tuple[Optional[Dict[str, Any]], str]:
    cursor = conn.cursor()

    # VULNERABLE: Direct string concatenation
    query = (
        f"SELECT * FROM users WHERE username = '{username}' AND password = '{password}'"
    )

    cursor.execute(query)
    user = cursor.fetchone()

    if user:
        return dict(user), query
    return None, query


def execute_vulnerable_search(
    conn: sqlite3.Connection, q: str
) -> Tuple[List[Dict[str, Any]], str]:
    cursor = conn.cursor()

    # VULNERABLE: String interpolation
    query = f"SELECT id, username, email, role FROM users WHERE username LIKE '%{q}%'"

    cursor.execute(query)
    users = [dict(row) for row in cursor.fetchall()]
    return users, query
