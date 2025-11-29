#!/usr/bin/env python3
"""
SQLite setup script for SRCA platform
Creates database and runs basic migrations using SQLite
"""

import sqlite3
import bcrypt
import uuid
from datetime import datetime, timedelta
import random
import os

DB_PATH = "srca.db"

def create_database():
    """Create SQLite database and tables"""
    try:
        conn = sqlite3.connect(DB_PATH)
        cursor = conn.cursor()
        
        print("🚀 Creating SQLite database...")
        
        # Create tables
        tables = [
            """
            CREATE TABLE IF NOT EXISTS users (
                id TEXT PRIMARY KEY,
                username TEXT UNIQUE NOT NULL,
                email TEXT UNIQUE NOT NULL,
                phone_number TEXT UNIQUE,
                password_hash TEXT,
                role TEXT DEFAULT 'community',
                is_active BOOLEAN DEFAULT 1,
                is_verified BOOLEAN DEFAULT 0,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
            """,
            
            """
            CREATE TABLE IF NOT EXISTS locations (
                id TEXT PRIMARY KEY,
                name TEXT NOT NULL,
                latitude REAL NOT NULL,
                longitude REAL NOT NULL,
                population INTEGER DEFAULT 0,
                region TEXT,
                country TEXT DEFAULT 'Kenya',
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
            """,
            
            """
            CREATE TABLE IF NOT EXISTS network_providers (
                id TEXT PRIMARY KEY,
                name TEXT NOT NULL,
                country TEXT NOT NULL,
                network_types TEXT,
                is_active BOOLEAN DEFAULT 1,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                UNIQUE(name, country)
            )
            """,
            
            """
            CREATE TABLE IF NOT EXISTS connectivity_data (
                id TEXT PRIMARY KEY,
                location_id TEXT REFERENCES locations(id) ON DELETE CASCADE,
                provider_id TEXT REFERENCES network_providers(id) ON DELETE SET NULL,
                signal_strength TEXT,
                network_type TEXT,
                download_speed REAL,
                upload_speed REAL,
                latency REAL,
                provider TEXT,
                quality_score REAL DEFAULT 0.0,
                timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
            """,
            
            """
            CREATE TABLE IF NOT EXISTS alerts (
                id TEXT PRIMARY KEY,
                location_id TEXT REFERENCES locations(id) ON DELETE CASCADE,
                alert_type TEXT NOT NULL,
                title TEXT NOT NULL,
                message TEXT NOT NULL,
                severity TEXT DEFAULT 'medium',
                is_active BOOLEAN DEFAULT 1,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                resolved_at TIMESTAMP
            )
            """,
            
            """
            CREATE TABLE IF NOT EXISTS ussd_reports (
                id TEXT PRIMARY KEY,
                phone_number TEXT,
                session_id TEXT,
                issue_type TEXT,
                location_id TEXT REFERENCES locations(id) ON DELETE SET NULL,
                description TEXT,
                severity TEXT DEFAULT 'medium',
                status TEXT DEFAULT 'new',
                reported_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
            """
        ]
        
        for table_sql in tables:
            cursor.execute(table_sql)
        
        conn.commit()
        print("✅ Database tables created")
        
        # Seed sample data
        seed_data(cursor, conn)
        
        cursor.close()
        conn.close()
        return True
        
    except Exception as e:
        print(f"❌ Error creating database: {e}")
        return False

def seed_data(cursor, conn):
    """Seed sample data"""
    print("🌱 Seeding sample data...")
    
    # Check if data already exists
    cursor.execute("SELECT COUNT(*) FROM locations")
    if cursor.fetchone()[0] > 0:
        print("Sample data already exists")
        return
    
    # Seed locations
    locations = [
        {"name": "Kibera", "lat": -1.3133, "lng": 36.7892, "pop": 200000, "region": "Nairobi"},
        {"name": "Mathare", "lat": -1.2581, "lng": 36.8617, "pop": 180000, "region": "Nairobi"},
        {"name": "Mukuru", "lat": -1.3067, "lng": 36.8833, "pop": 100000, "region": "Nairobi"},
        {"name": "Kawangware", "lat": -1.2833, "lng": 36.7333, "pop": 150000, "region": "Nairobi"},
        {"name": "Dandora", "lat": -1.2500, "lng": 36.8833, "pop": 120000, "region": "Nairobi"}
    ]
    
    location_ids = []
    for loc in locations:
        loc_id = str(uuid.uuid4())
        location_ids.append(loc_id)
        cursor.execute("""
            INSERT INTO locations (id, name, latitude, longitude, population, region, country)
            VALUES (?, ?, ?, ?, ?, ?, 'Kenya')
        """, (loc_id, loc["name"], loc["lat"], loc["lng"], loc["pop"], loc["region"]))
    
    # Seed providers
    providers = [
        {"name": "Safaricom", "types": "2G,3G,4G,5G"},
        {"name": "Airtel Kenya", "types": "2G,3G,4G"},
        {"name": "Telkom Kenya", "types": "2G,3G,4G"}
    ]
    
    provider_ids = []
    for prov in providers:
        prov_id = str(uuid.uuid4())
        provider_ids.append((prov_id, prov["name"]))
        cursor.execute("""
            INSERT INTO network_providers (id, name, country, network_types, is_active)
            VALUES (?, ?, 'Kenya', ?, 1)
        """, (prov_id, prov["name"], prov["types"]))
    
    # Seed connectivity data
    for i in range(50):
        loc_id = random.choice(location_ids)
        prov_id, prov_name = random.choice(provider_ids)
        
        cursor.execute("""
            INSERT INTO connectivity_data 
            (id, location_id, provider_id, signal_strength, network_type, 
             download_speed, upload_speed, latency, provider, quality_score, timestamp)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """, (
            str(uuid.uuid4()),
            loc_id,
            prov_id,
            random.choice(["poor", "fair", "good", "excellent"]),
            random.choice(["3G", "4G"]),
            random.uniform(1, 50),
            random.uniform(0.5, 10),
            random.uniform(20, 200),
            prov_name,
            random.uniform(30, 95),
            datetime.now() - timedelta(days=random.randint(0, 30))
        ))
    
    # Create admin user
    password_hash = bcrypt.hashpw("admin123".encode('utf-8'), bcrypt.gensalt()).decode('utf-8')
    cursor.execute("""
        INSERT INTO users (id, username, email, password_hash, role, is_active, is_verified)
        VALUES (?, 'admin', 'admin@srca.com', ?, 'admin', 1, 1)
    """, (str(uuid.uuid4()), password_hash))
    
    # Create some sample alerts
    for i in range(5):
        loc_id = random.choice(location_ids)
        cursor.execute("""
            INSERT INTO alerts (id, location_id, alert_type, title, message, severity, is_active)
            VALUES (?, ?, ?, ?, ?, ?, ?)
        """, (
            str(uuid.uuid4()),
            loc_id,
            random.choice(["outage", "degraded", "maintenance"]),
            f"Network Issue #{i+1}",
            f"Sample alert message for testing purposes",
            random.choice(["low", "medium", "high"]),
            random.choice([0, 1])
        ))
    
    conn.commit()
    print("✅ Sample data seeded successfully")

def main():
    print("🚀 SRCA SQLite Database Setup")
    print("=" * 50)
    
    if os.path.exists(DB_PATH):
        print(f"📊 Database file '{DB_PATH}' already exists")
        response = input("Do you want to recreate it? (y/N): ")
        if response.lower() == 'y':
            os.remove(DB_PATH)
            print("🗑️ Existing database removed")
        else:
            print("✅ Using existing database")
            return
    
    if not create_database():
        return
    
    print(f"\n✅ SQLite database setup completed successfully!")
    print(f"📁 Database file: {os.path.abspath(DB_PATH)}")
    print("\nYou can now:")
    print("- Start the API server: python sqlite_main.py")
    print("- Access the API docs: http://localhost:8000/docs")
    print("- Login with: admin / admin123")

if __name__ == "__main__":
    main()