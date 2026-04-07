import sqlite3
import os

DB_PATH = os.path.join(os.path.dirname(__file__), "db", "vulnerable.db")


def init_db():
    os.makedirs(os.path.dirname(DB_PATH), exist_ok=True)
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()

    # Create a vulnerable users table
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT NOT NULL,
            password TEXT NOT NULL,
            email TEXT,
            role TEXT DEFAULT 'user'
        )
    """)

    # Create a vulnerable guestbook table for Stored XSS
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS guestbook (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            message TEXT NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    """)

    # Check if data exists
    cursor.execute("SELECT COUNT(*) FROM users")
    if cursor.fetchone()[0] == 0:
        # Insert sample data including an admin target
        sample_users = [
            ("admin", "super_secret_pwn_me", "admin@kali-lab.local", "system_admin"),
            ("john", "password123", "john@example.com", "user"),
            ("alice", "qwerty", "alice@example.com", "user"),
            ("guest", "guest", "guest@example.com", "guest"),
        ]
        cursor.executemany(
            "INSERT INTO users (username, password, email, role) VALUES (?, ?, ?, ?)",
            sample_users,
        )
        conn.commit()

    # Pre-populate guestbook
    cursor.execute("SELECT COUNT(*) FROM guestbook")
    if cursor.fetchone()[0] == 0:
        cursor.executemany(
            "INSERT INTO guestbook (name, message) VALUES (?, ?)",
            [
                (
                    "Admin",
                    "Welcome to the new Vulnerable Guestbook! Feel free to leave a message.",
                ),
                ("User1", "First! Very cool lab."),
            ],
        )
        conn.commit()

    conn.close()


def get_db_connection():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def get_db():
    db = get_db_connection()
    try:
        yield db
    finally:
        db.close()
