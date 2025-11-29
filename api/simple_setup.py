#!/usr/bin/env python3
"""
Simple setup script for SRCA platform
Creates database and runs basic migrations
"""

import os
import sys
import psycopg2
from psycopg2.extensions import ISOLATION_LEVEL_AUTOCOMMIT
import bcrypt
import uuid
from datetime import datetime, timedelta
import random
import json

# Database configuration
DB_HOST = "localhost"
DB_PORT = "5432"
DB_NAME = "srca_db"
DB_USER = "postgres"
DB_PASSWORD = "password"

def create_database():
    """Create the database if it doesn't exist"""
    try:
        # Connect to PostgreSQL server
        conn = psycopg2.connect(
            host=DB_HOST,
            port=DB_PORT,
            user=DB_USER,
            password=DB_PASSWORD,
            database="postgres"
        )
        conn.set_isolation_level(ISOLATION_LEVEL_AUTOCOMMIT)
        cursor = conn.cursor()
        
        # Check if database exists
        cursor.execute("SELECT 1 FROM pg_database WHERE datname = %s", (DB_NAME,))
        if not cursor.fetchone():
            cursor.execute(f"CREATE DATABASE {DB_NAME}")
            print(f"✅ Database '{DB_NAME}' created")
        else:
            print(f"📊 Database '{DB_NAME}' already exists")
        
        cursor.close()
        conn.close()
        return True
    except Exception as e:
        print(f"❌ Error creating database: {e}")
        return False

def run_migrations():
    """Run database migrations"""
    try:
        conn = psycopg2.connect(
            host=DB_HOST,
            port=DB_PORT,
            user=DB_USER,
            password=DB_PASSWORD,
            database=DB_NAME
        )
        cursor = conn.cursor()
        
        print("🚀 Running database migrations...")
        
        # Create tables
        tables = [
            """
            CREATE TABLE IF NOT EXISTS users (
                id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
                username VARCHAR(50) UNIQUE NOT NULL,
                email VARCHAR(255) UNIQUE NOT NULL,
                phone_number VARCHAR(20) UNIQUE,
                password_hash VARCHAR(255),
                role VARCHAR(20) DEFAULT 'community',
                is_active BOOLEAN DEFAULT true,
                is_verified BOOLEAN DEFAULT false,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
            """,
            
            """
            CREATE TABLE IF NOT EXISTS locations (
                id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
                name VARCHAR(255) NOT NULL,
                latitude FLOAT NOT NULL,
                longitude FLOAT NOT NULL,
                population INTEGER DEFAULT 0,
                region VARCHAR(100),
                country VARCHAR(100) DEFAULT 'Kenya',
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
            """,
            
            """
            CREATE TABLE IF NOT EXISTS network_providers (
                id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
                name VARCHAR(100) NOT NULL,
                country VARCHAR(100) NOT NULL,
                network_types TEXT,
                is_active BOOLEAN DEFAULT true,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                UNIQUE(name, country)
            )
            """,
            
            """
            CREATE TABLE IF NOT EXISTS connectivity_data (
                id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
                location_id UUID REFERENCES locations(id) ON DELETE CASCADE,
                provider_id UUID REFERENCES network_providers(id) ON DELETE SET NULL,
                signal_strength VARCHAR(50),
                network_type VARCHAR(10),
                download_speed FLOAT,
                upload_speed FLOAT,
                latency FLOAT,
                provider VARCHAR(100),
                quality_score FLOAT DEFAULT 0.0,
                timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
            """,
            
            """
            CREATE TABLE IF NOT EXISTS alerts (
                id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
                location_id UUID REFERENCES locations(id) ON DELETE CASCADE,
                alert_type VARCHAR(50) NOT NULL,
                title VARCHAR(255) NOT NULL,
                message TEXT NOT NULL,
                severity VARCHAR(20) DEFAULT 'medium',
                is_active BOOLEAN DEFAULT true,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                resolved_at TIMESTAMP
            )
            """,
            
            """
            CREATE TABLE IF NOT EXISTS ussd_reports (
                id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
                phone_number VARCHAR(20),
                session_id VARCHAR(100),
                issue_type VARCHAR(100),
                location_id UUID REFERENCES locations(id) ON DELETE SET NULL,
                description TEXT,
                severity VARCHAR(20) DEFAULT 'medium',
                status VARCHAR(20) DEFAULT 'new',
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
        print(f"❌ Error running migrations: {e}")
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
            VALUES (%s, %s, %s, %s, %s, %s, 'Kenya')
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
            VALUES (%s, %s, 'Kenya', %s, true)
        """, (prov_id, prov["name"], prov["types"]))
    
    # Seed connectivity data
    for i in range(50):
        loc_id = random.choice(location_ids)
        prov_id, prov_name = random.choice(provider_ids)
        
        cursor.execute("""
            INSERT INTO connectivity_data 
            (id, location_id, provider_id, signal_strength, network_type, 
             download_speed, upload_speed, latency, provider, quality_score, timestamp)
            VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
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
        VALUES (%s, 'admin', 'admin@srca.com', %s, 'admin', true, true)
    """, (str(uuid.uuid4()), password_hash))
    
    conn.commit()
    print("✅ Sample data seeded successfully")

def main():
    print("🚀 SRCA Database Setup")
    print("=" * 50)
    
    if not create_database():
        sys.exit(1)
    
    if not run_migrations():
        sys.exit(1)
    
    print("\n✅ Database setup completed successfully!")
    print("\nYou can now:")
    print("- Start the API server: python main.py")
    print("- Access the web app: http://localhost:3000")
    print("- Login with: admin / admin123")

if __name__ == "__main__":
    main()