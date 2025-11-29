#!/usr/bin/env python3
"""
Ultra-simple migration runner for SRCA platform
Creates the basic database schema using psycopg2
"""

import os
import sys
import json
import uuid
from datetime import datetime, timedelta
import random

try:
    import psycopg2
    from psycopg2.extras import Json
except ImportError:
    print("❌ psycopg2 not found. Install with: sudo apt install python3-psycopg2")
    sys.exit(1)

# Database connection parameters
DB_PARAMS = {
    'host': 'localhost',
    'database': 'srca_db',
    'user': 'postgres',
    'password': 'password',
    'port': 5432
}

def create_database_if_not_exists():
    """Create database if it doesn't exist"""
    try:
        # Connect to postgres database to create srca_db
        conn_params = DB_PARAMS.copy()
        conn_params['database'] = 'postgres'
        
        conn = psycopg2.connect(**conn_params)
        conn.autocommit = True
        cur = conn.cursor()
        
        # Check if database exists
        cur.execute("SELECT 1 FROM pg_database WHERE datname = 'srca_db'")
        if not cur.fetchone():
            cur.execute("CREATE DATABASE srca_db")
            print("✅ Created database 'srca_db'")
        else:
            print("📊 Database 'srca_db' already exists")
        
        cur.close()
        conn.close()
        
    except Exception as e:
        print(f"❌ Error creating database: {e}")
        print("Make sure PostgreSQL is running and you have the correct credentials")
        sys.exit(1)

def run_migrations():
    """Run database migrations"""
    try:
        # Create database if needed
        create_database_if_not_exists()
        
        # Connect to srca_db
        conn = psycopg2.connect(**DB_PARAMS)
        cur = conn.cursor()
        
        print("🚀 SRCA Database Setup")
        print("=" * 50)
        
        # Create migration tracking table
        cur.execute("""
            CREATE TABLE IF NOT EXISTS schema_migrations (
                version VARCHAR(10) PRIMARY KEY,
                applied_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                description TEXT
            );
        """)
        
        # Check applied migrations
        cur.execute("SELECT version FROM schema_migrations ORDER BY version")
        applied = [row[0] for row in cur.fetchall()]
        
        if "001" not in applied:
            print("📊 Running initial schema migration...")
            create_initial_schema(cur)
            cur.execute(
                "INSERT INTO schema_migrations (version, description) VALUES ('001', 'Initial schema')"
            )
            print("✅ Initial schema created")
        
        if "002" not in applied:
            print("🤖 Running AI analytics migration...")
            create_ai_schema(cur)
            cur.execute(
                "INSERT INTO schema_migrations (version, description) VALUES ('002', 'AI analytics schema')"
            )
            print("✅ AI analytics schema created")
        
        # Check if sample data exists
        cur.execute("SELECT COUNT(*) FROM locations")
        if cur.fetchone()[0] == 0:
            print("\n🌱 Seeding sample data...")
            seed_sample_data(cur)
            print("✅ Sample data seeded")
        else:
            print("\n📊 Sample data already exists")
        
        conn.commit()
        
        print("\n✅ Database setup completed successfully!")
        print("\nYou can now:")
        print("- Start the API server: python main.py")
        print("- Access the web app: http://localhost:3000")
        print("- Login with: admin / admin123")
        
    except Exception as e:
        print(f"❌ Error during setup: {e}")
        import traceback
        traceback.print_exc()
        sys.exit(1)
    finally:
        if 'cur' in locals():
            cur.close()
        if 'conn' in locals():
            conn.close()

def create_initial_schema(cur):
    """Create initial database schema"""
    
    # Enable UUID extension
    cur.execute('CREATE EXTENSION IF NOT EXISTS "uuid-ossp"')
    
    tables = [
        """
        CREATE TABLE IF NOT EXISTS users (
            id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
            username VARCHAR(50) UNIQUE NOT NULL,
            email VARCHAR(255) UNIQUE NOT NULL,
            phone_number VARCHAR(20) UNIQUE,
            password_hash VARCHAR(255),
            role VARCHAR(20) DEFAULT 'community',
            is_active BOOLEAN DEFAULT true,
            is_verified BOOLEAN DEFAULT false,
            oauth_provider VARCHAR(20),
            oauth_id VARCHAR(255),
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
        """,
        
        """
        CREATE TABLE IF NOT EXISTS locations (
            id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
            name VARCHAR(255) NOT NULL,
            latitude FLOAT NOT NULL,
            longitude FLOAT NOT NULL,
            population INTEGER DEFAULT 0,
            region VARCHAR(100),
            country VARCHAR(100) DEFAULT 'Kenya',
            elevation FLOAT,
            terrain_type VARCHAR(50),
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
        """,
        
        """
        CREATE TABLE IF NOT EXISTS network_providers (
            id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
            name VARCHAR(100) NOT NULL,
            country VARCHAR(100) NOT NULL,
            network_types JSON,
            coverage_areas JSON,
            is_active BOOLEAN DEFAULT true,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            UNIQUE(name, country)
        )
        """,
        
        """
        CREATE TABLE IF NOT EXISTS connectivity_data (
            id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
            location_id UUID REFERENCES locations(id) ON DELETE CASCADE,
            provider_id UUID REFERENCES network_providers(id) ON DELETE SET NULL,
            signal_strength VARCHAR(50),
            network_type VARCHAR(10),
            download_speed FLOAT,
            upload_speed FLOAT,
            latency FLOAT,
            provider VARCHAR(100),
            quality_score FLOAT DEFAULT 0.0,
            timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            weather_condition VARCHAR(50),
            time_of_day VARCHAR(20),
            user_reported BOOLEAN DEFAULT false
        )
        """,
        
        """
        CREATE TABLE IF NOT EXISTS ussd_reports (
            id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
            phone_number VARCHAR(20),
            session_id VARCHAR(100),
            issue_type VARCHAR(100),
            location_id UUID REFERENCES locations(id) ON DELETE SET NULL,
            description TEXT,
            severity VARCHAR(20) DEFAULT 'medium',
            status VARCHAR(20) DEFAULT 'new',
            source VARCHAR(20) DEFAULT 'ussd',
            reported_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            resolved_at TIMESTAMP,
            metadata JSON
        )
        """,
        
        """
        CREATE TABLE IF NOT EXISTS alerts (
            id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
            location_id UUID REFERENCES locations(id) ON DELETE CASCADE,
            alert_type VARCHAR(50) NOT NULL,
            title VARCHAR(255) NOT NULL,
            message TEXT NOT NULL,
            severity VARCHAR(20) DEFAULT 'medium',
            is_active BOOLEAN DEFAULT true,
            affected_providers JSON,
            estimated_resolution TIMESTAMP,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            resolved_at TIMESTAMP,
            created_by UUID REFERENCES users(id) ON DELETE SET NULL
        )
        """,
        
        """
        CREATE TABLE IF NOT EXISTS sms_notifications (
            id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
            phone_number VARCHAR(20) NOT NULL,
            message TEXT NOT NULL,
            alert_id UUID REFERENCES alerts(id) ON DELETE SET NULL,
            status VARCHAR(20) DEFAULT 'pending',
            provider_response JSON,
            sent_at TIMESTAMP,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            retry_count INTEGER DEFAULT 0
        )
        """
    ]
    
    for table_sql in tables:
        cur.execute(table_sql)
    
    # Create indexes
    indexes = [
        "CREATE INDEX IF NOT EXISTS idx_users_email ON users(email)",
        "CREATE INDEX IF NOT EXISTS idx_users_phone ON users(phone_number)",
        "CREATE INDEX IF NOT EXISTS idx_locations_coords ON locations(latitude, longitude)",
        "CREATE INDEX IF NOT EXISTS idx_connectivity_location ON connectivity_data(location_id)",
        "CREATE INDEX IF NOT EXISTS idx_connectivity_timestamp ON connectivity_data(timestamp)",
        "CREATE INDEX IF NOT EXISTS idx_ussd_phone ON ussd_reports(phone_number)",
        "CREATE INDEX IF NOT EXISTS idx_alerts_location ON alerts(location_id)",
        "CREATE INDEX IF NOT EXISTS idx_sms_phone ON sms_notifications(phone_number)"
    ]
    
    for index_sql in indexes:
        cur.execute(index_sql)

def create_ai_schema(cur):
    """Create AI analytics tables"""
    tables = [
        """
        CREATE TABLE IF NOT EXISTS ai_analysis (
            id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
            location_id UUID REFERENCES locations(id) ON DELETE CASCADE,
            analysis_type VARCHAR(50) NOT NULL,
            input_data JSON NOT NULL,
            analysis_result JSON NOT NULL,
            recommendations JSON,
            confidence_score FLOAT,
            model_version VARCHAR(50),
            processing_time_ms INTEGER,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
        """,
        
        """
        CREATE TABLE IF NOT EXISTS network_predictions (
            id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
            location_id UUID REFERENCES locations(id) ON DELETE CASCADE,
            provider_id UUID REFERENCES network_providers(id) ON DELETE SET NULL,
            prediction_type VARCHAR(50) NOT NULL,
            predicted_quality FLOAT,
            predicted_outage_risk FLOAT,
            best_time_slots JSON,
            weather_impact JSON,
            congestion_forecast JSON,
            valid_from TIMESTAMP NOT NULL,
            valid_until TIMESTAMP NOT NULL,
            accuracy_score FLOAT,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
        """,
        
        """
        CREATE TABLE IF NOT EXISTS infrastructure_recommendations (
            id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
            location_id UUID REFERENCES locations(id) ON DELETE CASCADE,
            recommendation_type VARCHAR(50) NOT NULL,
            priority VARCHAR(20) DEFAULT 'medium',
            title VARCHAR(255) NOT NULL,
            description TEXT NOT NULL,
            estimated_cost FLOAT,
            estimated_impact JSON,
            implementation_timeline VARCHAR(100),
            stakeholders JSON,
            status VARCHAR(20) DEFAULT 'proposed',
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
        """
    ]
    
    for table_sql in tables:
        cur.execute(table_sql)

def seed_sample_data(cur):
    """Seed basic sample data"""
    
    # Seed locations
    locations = [
        {"name": "Kibera", "lat": -1.3133, "lng": 36.7892, "pop": 200000, "region": "Nairobi"},
        {"name": "Mathare", "lat": -1.2581, "lng": 36.8617, "pop": 180000, "region": "Nairobi"},
        {"name": "Mukuru", "lat": -1.3067, "lng": 36.8833, "pop": 100000, "region": "Nairobi"},
        {"name": "Kawangware", "lat": -1.2833, "lng": 36.7333, "pop": 150000, "region": "Nairobi"},
        {"name": "Dandora", "lat": -1.2500, "lng": 36.8833, "pop": 120000, "region": "Nairobi"},
        {"name": "Korogocho", "lat": -1.2167, "lng": 36.8833, "pop": 150000, "region": "Nairobi"},
        {"name": "Vihiga", "lat": 0.0833, "lng": 34.7167, "pop": 50000, "region": "Western"},
        {"name": "Kakamega", "lat": 0.2833, "lng": 34.7500, "pop": 107227, "region": "Western"},
        {"name": "Bungoma", "lat": 0.5667, "lng": 34.5667, "pop": 75000, "region": "Western"},
        {"name": "Eldoret", "lat": 0.5167, "lng": 35.2833, "pop": 289380, "region": "Rift Valley"}
    ]
    
    location_ids = []
    for loc in locations:
        loc_id = str(uuid.uuid4())
        location_ids.append(loc_id)
        cur.execute("""
            INSERT INTO locations (id, name, latitude, longitude, population, region, country)
            VALUES (%s, %s, %s, %s, %s, %s, 'Kenya')
        """, (loc_id, loc["name"], loc["lat"], loc["lng"], loc["pop"], loc["region"]))
    
    # Seed providers
    providers = [
        {"name": "Safaricom", "types": ["2G", "3G", "4G", "5G"]},
        {"name": "Airtel Kenya", "types": ["2G", "3G", "4G"]},
        {"name": "Telkom Kenya", "types": ["2G", "3G", "4G"]},
        {"name": "Faiba 4G", "types": ["4G"]}
    ]
    
    provider_ids = []
    for prov in providers:
        prov_id = str(uuid.uuid4())
        provider_ids.append((prov_id, prov["name"]))
        cur.execute("""
            INSERT INTO network_providers (id, name, country, network_types, is_active)
            VALUES (%s, %s, 'Kenya', %s, true)
        """, (prov_id, prov["name"], Json(prov["types"])))
    
    # Seed connectivity data (500 records)
    for i in range(500):
        loc_id = random.choice(location_ids)
        prov_id, prov_name = random.choice(provider_ids)
        
        signal_strength = random.choice(["poor", "fair", "good", "excellent"])
        network_type = random.choice(["2G", "3G", "4G", "5G"])
        
        # Speed varies by network type
        speed_multiplier = {"2G": 0.1, "3G": 1, "4G": 10, "5G": 50}[network_type]
        download_speed = random.uniform(0.5, 20) * speed_multiplier
        upload_speed = download_speed * random.uniform(0.1, 0.5)
        latency = random.uniform(20, 200) / speed_multiplier
        
        quality_score = {
            "poor": random.uniform(0, 25),
            "fair": random.uniform(25, 50),
            "good": random.uniform(50, 75),
            "excellent": random.uniform(75, 100)
        }[signal_strength]
        
        timestamp = datetime.now() - timedelta(days=random.randint(0, 30))
        
        cur.execute("""
            INSERT INTO connectivity_data 
            (id, location_id, provider_id, signal_strength, network_type, 
             download_speed, upload_speed, latency, provider, quality_score, 
             timestamp, weather_condition, time_of_day, user_reported)
            VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
        """, (
            str(uuid.uuid4()), loc_id, prov_id, signal_strength, network_type,
            download_speed, upload_speed, latency, prov_name, quality_score,
            timestamp, random.choice(["sunny", "cloudy", "rainy", "stormy"]),
            random.choice(["morning", "afternoon", "evening", "night"]),
            random.choice([True, False])
        ))
    
    # Seed USSD reports (100 records)
    issue_types = ["No Signal", "Slow Internet", "High Cost", "Network Outage", "Poor Call Quality"]
    
    for i in range(100):
        loc_id = random.choice(location_ids)
        phone_number = f"+254{random.randint(700000000, 799999999)}"
        issue_type = random.choice(issue_types)
        severity = random.choice(["low", "medium", "high", "critical"])
        status = random.choice(["new", "in_progress", "resolved", "closed"])
        
        reported_at = datetime.now() - timedelta(days=random.randint(0, 30))
        resolved_at = None
        if status in ["resolved", "closed"]:
            resolved_at = reported_at + timedelta(hours=random.randint(1, 72))
        
        cur.execute("""
            INSERT INTO ussd_reports 
            (id, phone_number, session_id, issue_type, location_id, 
             description, severity, status, source, reported_at, resolved_at, metadata)
            VALUES (%s, %s, %s, %s, %s, %s, %s, %s, 'ussd', %s, %s, %s)
        """, (
            str(uuid.uuid4()), phone_number, f"USSD_{random.randint(100000, 999999)}",
            issue_type, loc_id, f"User reported {issue_type.lower()} in the area",
            severity, status, reported_at, resolved_at,
            Json({"user_agent": "USSD", "session_duration": random.randint(30, 300)})
        ))
    
    # Seed alerts (50 records)
    alert_types = ["outage", "degraded", "maintenance", "weather_impact", "congestion"]
    
    for i in range(50):
        loc_id = random.choice(location_ids)
        alert_type = random.choice(alert_types)
        severity = random.choice(["low", "medium", "high", "critical"])
        is_active = random.choice([True, False])
        
        created_at = datetime.now() - timedelta(days=random.randint(0, 30))
        resolved_at = None
        if not is_active:
            resolved_at = created_at + timedelta(hours=random.randint(1, 48))
        
        title = f"{alert_type.replace('_', ' ').title()} Alert"
        message = f"Network {alert_type.replace('_', ' ')} detected in the area. Please check your connectivity."
        
        cur.execute("""
            INSERT INTO alerts 
            (id, location_id, alert_type, title, message, severity, is_active,
             affected_providers, estimated_resolution, created_at, resolved_at)
            VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
        """, (
            str(uuid.uuid4()), loc_id, alert_type, title, message, severity, is_active,
            Json(random.sample(["Safaricom", "Airtel Kenya", "Telkom Kenya"], random.randint(1, 3))),
            created_at + timedelta(hours=random.randint(1, 24)) if is_active else None,
            created_at, resolved_at
        ))
    
    # Create admin user
    try:
        import bcrypt
        password_hash = bcrypt.hashpw("admin123".encode('utf-8'), bcrypt.gensalt()).decode('utf-8')
    except ImportError:
        # Fallback to simple hash if bcrypt not available
        import hashlib
        password_hash = hashlib.sha256("admin123".encode()).hexdigest()
    
    cur.execute("""
        INSERT INTO users (id, username, email, password_hash, role, is_active, is_verified)
        VALUES (%s, 'admin', 'admin@srca.com', %s, 'admin', true, true)
    """, (str(uuid.uuid4()), password_hash))

if __name__ == "__main__":
    run_migrations()