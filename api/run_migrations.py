#!/usr/bin/env python3
"""
Simple migration runner for SRCA platform
Run database migrations and seed data
"""

import asyncio
import os
import sys
from pathlib import Path

# Add the current directory to Python path
sys.path.append(str(Path(__file__).parent))

# Simple database URL from environment or default
DATABASE_URL = os.getenv("DATABASE_URL", "postgresql+asyncpg://postgres:password@localhost:5432/srca_db")

async def run_simple_migrations():
    """Run simple SQL migrations directly"""
    from sqlalchemy.ext.asyncio import create_async_engine
    from sqlalchemy import text
    
    engine = create_async_engine(DATABASE_URL)
    
    try:
        print("🚀 SRCA Database Setup")
        print("=" * 50)
        
        async with engine.begin() as conn:
            # Create migration tracking table
            await conn.execute(text("""
                CREATE TABLE IF NOT EXISTS schema_migrations (
                    version VARCHAR(10) PRIMARY KEY,
                    applied_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    description TEXT
                );
            """))
            
            # Check if migrations already applied
            result = await conn.execute(text("SELECT version FROM schema_migrations ORDER BY version"))
            applied = [row[0] for row in result.fetchall()]
            
            if "001" not in applied:
                print("📊 Running initial schema migration...")
                await create_initial_schema(conn)
                await conn.execute(text(
                    "INSERT INTO schema_migrations (version, description) VALUES ('001', 'Initial schema')"
                ))
                print("✅ Initial schema created")
            
            if "002" not in applied:
                print("🤖 Running AI analytics migration...")
                await create_ai_schema(conn)
                await conn.execute(text(
                    "INSERT INTO schema_migrations (version, description) VALUES ('002', 'AI analytics schema')"
                ))
                print("✅ AI analytics schema created")
        
        print("\n🌱 Seeding sample data...")
        await seed_sample_data(engine)
        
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
        await engine.dispose()

async def create_initial_schema(conn):
    """Create initial database schema"""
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
            oauth_provider VARCHAR(20),
            oauth_id VARCHAR(255),
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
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
            elevation FLOAT,
            terrain_type VARCHAR(50),
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
        """,
        
        """
        CREATE TABLE IF NOT EXISTS network_providers (
            id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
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
            timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            weather_condition VARCHAR(50),
            time_of_day VARCHAR(20),
            user_reported BOOLEAN DEFAULT false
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
            source VARCHAR(20) DEFAULT 'ussd',
            reported_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            resolved_at TIMESTAMP,
            metadata JSON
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
            affected_providers JSON,
            estimated_resolution TIMESTAMP,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            resolved_at TIMESTAMP,
            created_by UUID REFERENCES users(id) ON DELETE SET NULL
        )
        """,
        
        """
        CREATE TABLE IF NOT EXISTS sms_notifications (
            id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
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
        await conn.execute(text(table_sql))
    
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
        await conn.execute(text(index_sql))

async def create_ai_schema(conn):
    """Create AI analytics tables"""
    tables = [
        """
        CREATE TABLE IF NOT EXISTS ai_analysis (
            id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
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
            id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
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
        """
    ]
    
    for table_sql in tables:
        await conn.execute(text(table_sql))

async def seed_sample_data(engine):
    """Seed basic sample data"""
    import json
    import uuid
    from datetime import datetime, timedelta
    import random
    
    async with engine.begin() as conn:
        # Check if data already exists
        result = await conn.execute(text("SELECT COUNT(*) FROM locations"))
        if result.scalar() > 0:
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
            await conn.execute(text("""
                INSERT INTO locations (id, name, latitude, longitude, population, region, country)
                VALUES (:id, :name, :lat, :lng, :pop, :region, 'Kenya')
            """), {"id": loc_id, **loc})
        
        # Seed providers
        providers = [
            {"name": "Safaricom", "types": ["2G", "3G", "4G", "5G"]},
            {"name": "Airtel Kenya", "types": ["2G", "3G", "4G"]},
            {"name": "Telkom Kenya", "types": ["2G", "3G", "4G"]}
        ]
        
        provider_ids = []
        for prov in providers:
            prov_id = str(uuid.uuid4())
            provider_ids.append((prov_id, prov["name"]))
            await conn.execute(text("""
                INSERT INTO network_providers (id, name, country, network_types, is_active)
                VALUES (:id, :name, 'Kenya', :types, true)
            """), {"id": prov_id, "name": prov["name"], "types": json.dumps(prov["types"])})
        
        # Seed connectivity data
        for i in range(100):
            loc_id = random.choice(location_ids)
            prov_id, prov_name = random.choice(provider_ids)
            
            await conn.execute(text("""
                INSERT INTO connectivity_data 
                (id, location_id, provider_id, signal_strength, network_type, 
                 download_speed, upload_speed, latency, provider, quality_score, timestamp)
                VALUES (:id, :loc_id, :prov_id, :signal, :network, :down, :up, :lat, :prov, :quality, :ts)
            """), {
                "id": str(uuid.uuid4()),
                "loc_id": loc_id,
                "prov_id": prov_id,
                "signal": random.choice(["poor", "fair", "good", "excellent"]),
                "network": random.choice(["3G", "4G"]),
                "down": random.uniform(1, 50),
                "up": random.uniform(0.5, 10),
                "lat": random.uniform(20, 200),
                "prov": prov_name,
                "quality": random.uniform(30, 95),
                "ts": datetime.now() - timedelta(days=random.randint(0, 30))
            })
        
        # Create admin user
        import bcrypt
        password_hash = bcrypt.hashpw("admin123".encode('utf-8'), bcrypt.gensalt()).decode('utf-8')
        
        await conn.execute(text("""
            INSERT INTO users (id, username, email, password_hash, role, is_active, is_verified)
            VALUES (:id, 'admin', 'admin@srca.com', :hash, 'admin', true, true)
        """), {"id": str(uuid.uuid4()), "hash": password_hash})
        
        print("✅ Sample data seeded successfully")

if __name__ == "__main__":
    asyncio.run(run_simple_migrations())