import sqlite3
import os

def add_column():
    db_path = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'app', 'database', 'database_vibe.db')
    conn = sqlite3.connect(db_path)
    cursor = conn.cursor()
    try:
        cursor.execute("ALTER TABLE users ADD COLUMN is_verified BOOLEAN DEFAULT 0;")
        conn.commit()
        print("Column added successfully.")
    except sqlite3.OperationalError as e:
        print(f"Error (possibly column already exists): {e}")
    finally:
        conn.close()

if __name__ == '__main__':
    add_column()
