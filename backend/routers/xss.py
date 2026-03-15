from fastapi import APIRouter, Form, HTTPException
from database import get_db_connection

router = APIRouter()

@router.post("/guestbook")
def add_entry(name: str = Form(...), message: str = Form(...)):
    conn = get_db_connection()
    cursor = conn.cursor()
    
    # VULNERABLE: Direct insertion without any sanitization
    # Since this is Stored XSS, we store the raw payload
    try:
        cursor.execute(
            "INSERT INTO guestbook (name, message) VALUES (?, ?)", 
            (name, message)
        )
        conn.commit()
        return {"success": True, "message": "Entry added successfully"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
    finally:
        conn.close()

@router.get("/guestbook")
def get_entries():
    conn = get_db_connection()
    cursor = conn.cursor()
    
    try:
        cursor.execute("SELECT id, name, message, created_at FROM guestbook ORDER BY id DESC")
        entries = [dict(row) for row in cursor.fetchall()]
        
        # VULNERABLE: We return raw HTML directly. The frontend must intentionally
        # use dangerouslySetInnerHTML to render this unescaped content.
        return {"success": True, "entries": entries}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
    finally:
        conn.close()
