import sqlite3
from typing import Optional, Dict, Any, List


def execute_get_user_info(
    db: sqlite3.Connection, user_id: int
) -> Optional[Dict[str, Any]]:
    cursor = db.cursor()
    cursor.execute(
        "SELECT id, username, email, role FROM users WHERE id = ?", (user_id,)
    )
    user = cursor.fetchone()

    if user:
        return dict(user)
    return None


def execute_get_all_users(db: sqlite3.Connection) -> List[Dict[str, Any]]:
    cursor = db.cursor()
    cursor.execute("SELECT id, username, email, role FROM users")
    users = cursor.fetchall()
    return [dict(user) for user in users]
