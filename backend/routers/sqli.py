from fastapi import APIRouter, Form, Depends
from database import get_db
import sqlite3

router = APIRouter()


@router.post(
    "/login",
    summary="User Login",
    description="Authenticates a user based on username and password. This endpoint is vulnerable to SQL Injection.",
)
def vulnerable_login(
    username: str = Form(...),
    password: str = Form(...),
    conn: sqlite3.Connection = Depends(get_db),
):
    cursor = conn.cursor()

    # VULNERABLE: Direct string concatenation
    query = (
        f"SELECT * FROM users WHERE username = '{username}' AND password = '{password}'"
    )

    cursor.execute(query)
    user = cursor.fetchone()

    if user:
        return {
            "success": True,
            "message": "Login successful",
            "user": dict(user),
            "query_executed": query,  # Return query for educational purposes
        }
    else:
        return {
            "success": False,
            "message": "Invalid credentials",
            "query_executed": query,
        }


@router.get(
    "/search",
    summary="Search for Users",
    description="Searches for users by a query string. This endpoint is vulnerable to SQL Injection.",
)
def vulnerable_search(q: str, conn: sqlite3.Connection = Depends(get_db)):
    cursor = conn.cursor()

    # VULNERABLE: String interpolation
    query = f"SELECT id, username, email, role FROM users WHERE username LIKE '%{q}%'"

    cursor.execute(query)
    users = [dict(row) for row in cursor.fetchall()]
    return {"success": True, "results": users, "query_executed": query}
