from fastapi import APIRouter, Form, HTTPException
from database import get_db_connection

router = APIRouter()

@router.post("/login")
def vulnerable_login(username: str = Form(...), password: str = Form(...)):
    conn = get_db_connection()
    cursor = conn.cursor()
    
    # VULNERABLE: Direct string concatenation
    query = f"SELECT * FROM users WHERE username = '{username}' AND password = '{password}'"
    
    try:
        cursor.execute(query)
        user = cursor.fetchone()
        
        if user:
            return {
                "success": True, 
                "message": "Login successful", 
                "user": dict(user),
                "query_executed": query # Return query for educational purposes
            }
        else:
            return {"success": False, "message": "Invalid credentials", "query_executed": query}
    except Exception as e:
        # Return error details to help with error-based SQLi
        raise HTTPException(status_code=500, detail=str(e))
    finally:
        conn.close()

@router.get("/search")
def vulnerable_search(q: str):
    conn = get_db_connection()
    cursor = conn.cursor()
    
    # VULNERABLE: String interpolation
    query = f"SELECT id, username, email, role FROM users WHERE username LIKE '%{q}%'"
    
    try:
        cursor.execute(query)
        users = [dict(row) for row in cursor.fetchall()]
        return {
            "success": True,
            "results": users,
            "query_executed": query
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
    finally:
        conn.close()
