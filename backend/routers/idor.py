from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
import sqlite3

from database import get_db
from services.vulnerable_idor_service import (
    execute_get_user_info,
    execute_get_all_users,
)

router = APIRouter()


# Pydantic model to control the output, excluding the password
class UserOut(BaseModel):
    id: int
    username: str
    email: str
    role: str


@router.get("/profile/{user_id}", response_model=UserOut)
def get_user_info(user_id: int, db: sqlite3.Connection = Depends(get_db)):
    """
    Vulnerable endpoint to get user information by ID.
    This endpoint does not check if the requester has permission to view the
    requested user's data, thus creating an Insecure Direct Object Reference
    (IDOR) vulnerability.
    """
    user = execute_get_user_info(db, user_id)

    if user is None:
        raise HTTPException(status_code=404, detail="User not found")

    return UserOut(**user)


@router.get("/users", response_model=list[UserOut])
def get_all_users(db: sqlite3.Connection = Depends(get_db)):
    """
    An endpoint to list all users, which is useful for the frontend lab.
    In a real secure app, this should be restricted to admins.
    """
    users = execute_get_all_users(db)
    return [UserOut(**user) for user in users]
