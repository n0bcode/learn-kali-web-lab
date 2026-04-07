from fastapi import APIRouter, Form, Depends
from database import get_db
import sqlite3
from services.vulnerable_sqli_service import (
    execute_vulnerable_login,
    execute_vulnerable_search,
)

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
    user, query = execute_vulnerable_login(conn, username, password)

    if user:
        return {
            "success": True,
            "message": "Login successful",
            "user": user,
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
    users, query = execute_vulnerable_search(conn, q)
    return {"success": True, "results": users, "query_executed": query}
