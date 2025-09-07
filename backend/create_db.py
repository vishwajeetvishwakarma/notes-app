#!/usr/bin/env python3
"""
Script to create the MySQL database for the notes application.
Run this before starting the FastAPI server.
"""

import pymysql
import sys
from app.config import get_settings

def create_database():
    """Create the notes_db database if it doesn't exist."""
    settings = get_settings()
    
    # Parse the database URL to get connection parameters
    # Format: mysql+pymysql://root:vishwak@localhost:3306/notes_db
    db_url = settings.database_url
    
    # Extract connection parameters
    if "mysql+pymysql://" in db_url:
        # Remove the driver part
        url_part = db_url.replace("mysql+pymysql://", "")
        
        # Split user:password@host:port/database
        if "@" in url_part:
            auth_part, host_db_part = url_part.split("@", 1)
            user, password = auth_part.split(":", 1)
            
            if "/" in host_db_part:
                host_port, database = host_db_part.split("/", 1)
            else:
                host_port = host_db_part
                database = "notes_db"
            
            if ":" in host_port:
                host, port = host_port.split(":", 1)
                port = int(port)
            else:
                host = host_port
                port = 3306
        else:
            print("Invalid database URL format")
            return False
    else:
        print("Unsupported database URL format")
        return False
    
    try:
        print(f"Connecting to MySQL server at {host}:{port}...")
        
        # Connect to MySQL server (without specifying a database)
        connection = pymysql.connect(
            host=host,
            port=port,
            user=user,
            password=password,
            charset='utf8mb4'
        )
        
        with connection.cursor() as cursor:
            # Create database if it doesn't exist
            cursor.execute(f"CREATE DATABASE IF NOT EXISTS {database} CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci")
            print(f"✅ Database '{database}' created successfully (or already exists)")
            
            # Show databases to confirm
            cursor.execute("SHOW DATABASES")
            databases = [row[0] for row in cursor.fetchall()]
            if database in databases:
                print(f"✅ Confirmed: Database '{database}' exists")
            else:
                print(f"❌ Error: Database '{database}' was not created")
                return False
        
        connection.close()
        return True
        
    except pymysql.Error as e:
        print(f"❌ MySQL Error: {e}")
        print(f"Make sure MySQL is running and the credentials are correct:")
        print(f"  Host: {host}")
        print(f"  Port: {port}")
        print(f"  User: {user}")
        print(f"  Password: {'*' * len(password)}")
        return False
    except Exception as e:
        print(f"❌ Unexpected error: {e}")
        return False

if __name__ == "__main__":
    print("🚀 Creating MySQL database for Notes App...")
    print("=" * 50)
    
    if create_database():
        print("=" * 50)
        print("✅ Database setup completed successfully!")
        print("You can now start the FastAPI server with:")
        print("   uvicorn main:app --reload")
        sys.exit(0)
    else:
        print("=" * 50)
        print("❌ Database setup failed!")
        print("Please check your MySQL installation and credentials.")
        sys.exit(1)
