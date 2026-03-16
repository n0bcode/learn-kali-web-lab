from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
import sqlite3

from database import get_db


router = APIRouter(
    prefix="/api/idor",
    tags=["idor"],
)


# Pydantic model to control the output, excluding the password
class UserOut(BaseModel):
    id: int
    username: str
    email: str
    role: str


@router.get("/users/{user_id}", response_model=UserOut)
def get_user_info(user_id: int, db: sqlite3.Connection = Depends(get_db)):
    """
    Vulnerable endpoint to get user information by ID.
    This endpoint does not check if the requester has permission to view the
    requested user's data, thus creating an Insecure Direct Object Reference
    (IDOR) vulnerability.
    """
    cursor = db.cursor()
    cursor.execute(
        "SELECT id, username, email, role FROM users WHERE id = ?",
        (user_id,)
    )
    user = cursor.fetchone()

    if user is None:
        raise HTTPException(status_code=404, detail="User not found")

    return UserOut(**user)


@router.get("/users", response_model=list[UserOut])
def get_all_users(db: sqlite3.Connection = Depends(get_db)):
    """
    An endpoint to list all users, which is useful for the frontend lab.
    In a real secure app, this should be restricted to admins.
    """
    cursor = db.cursor()
    cursor.execute("SELECT id, username, email, role FROM users")
    users = cursor.fetchall()
    return [UserOut(**user) for user in users]
