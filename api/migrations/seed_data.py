#!/usr/bin/env python3
"""Seed data for SRCA platform"""

import asyncio
import json
import uuid
from datetime import datetime, timedelta
from pathlib import Path
from typing import List

from sqlalchemy import text
from sqlalchemy.ext.asyncio import create_async_engine

# Sample data for seeding
KENYAN_LOCATIONS = [
    {"name": "Kibera", "latitude": -1.3133, "longitude": 36.7892, "population": 200000, "region": "Nairobi"},
    {"name": "Mathare", "latitude": -1.2581, "longitude": 36.8617, "population": 180000, "region": "Nairobi"},
    {"name": "Mukuru", "latitude": -1.3067, "longitude": 36.8833, "population": 100000, "region": "Nairobi"},
    {"name": "Kawangware", "latitude": -1.2833, "longitude": 36.7333, "population": 150000, "region": "Nairobi"},
    {"name": "Dandora", "latitude": -1.2500, "longitude": 36.8833, "population": 120000, "region": "Nairobi"},
    {"name": "Korogocho", "latitude": -1.2167, "longitude": 36.8833, "population": 150000, "region": "Nairobi"},
    {"name": "Vihiga", "latitude": 0.0833, "longitude": 34.7167, "population": 50000, "region": "Western"},
    {"name": "Kakamega", "latitude": 0.2833, "longitude": 34.7500, "population": 107227, "region": "Western"},
    {"name": "Bungoma", "latitude": 0.5667, "longitude": 34.5667, "population": 75000, "region": "Western"},
    {"name": "Eldoret", "latitude": 0.5167, "longitude": 35.2833, "population": 289380, "region": "Rift Valley"}
]

NETWORK_PROVIDERS = [
    {"name": "Safaricom", "country": "Kenya", "network_types": ["2G", "3G", "4G", "5G"]},
    {"name": "Airtel Kenya", "country": "Kenya", "network_types": ["2G", "3G", "4G"]},
    {"name": "Telkom Kenya", "country": "Kenya", "network_types": ["2G", "3G", "4G"]},
    {"name": "Faiba 4G", "country": "Kenya", "network_types": ["4G"]}
]

ISSUE_TYPES = [
    "No Signal", "Slow Internet", "High Cost", "Network Outage", 
    "Poor Call Quality", "Data Connection Issues", "SMS Delivery Problems"
]

ALERT_TYPES = [
    "outage", "degraded", "maintenance", "weather_impact", "congestion"
]

class DataSeeder:
    def __init__(self, database_url: str):
        self.engine = create_async_engine(database_url)
    
    async def seed_locations(self):
        """Seed location data"""
        print("Seeding locations...")
        
        async with self.engine.begin() as conn:
            for location in KENYAN_LOCATIONS:
                location_id = str(uuid.uuid4())
                await conn.execute(
                    text("""
                        INSERT INTO locations (id, name, latitude, longitude, population, region, country)
                        VALUES (:id, :name, :latitude, :longitude, :population, :region, :country)
                        ON CONFLICT (name) DO NOTHING
                    """),
                    {
                        "id": location_id,
                        "name": location["name"],
                        "latitude": location["latitude"],
                        "longitude": location["longitude"],
                        "population": location["population"],
                        "region": location["region"],
                        "country": "Kenya"
                    }
                )
        
        print(f"✅ Seeded {len(KENYAN_LOCATIONS)} locations")
    
    async def seed_network_providers(self):
        """Seed network provider data"""
        print("Seeding network providers...")
        
        async with self.engine.begin() as conn:
            for provider in NETWORK_PROVIDERS:
                provider_id = str(uuid.uuid4())
                await conn.execute(
                    text("""
                        INSERT INTO network_providers (id, name, country, network_types, is_active)
                        VALUES (:id, :name, :country, :network_types, :is_active)
                        ON CONFLICT (name, country) DO NOTHING
                    """),
                    {
                        "id": provider_id,
                        "name": provider["name"],
                        "country": provider["country"],
                        "network_types": json.dumps(provider["network_types"]),
                        "is_active": True
                    }
                )
        
        print(f"✅ Seeded {len(NETWORK_PROVIDERS)} network providers")
    
    async def seed_connectivity_data(self, num_records: int = 500):
        """Seed connectivity data"""
        print(f"Seeding {num_records} connectivity records...")
        
        # Get location and provider IDs
        async with self.engine.begin() as conn:
            location_result = await conn.execute(text("SELECT id FROM locations"))
            location_ids = [row[0] for row in location_result.fetchall()]
            
            provider_result = await conn.execute(text("SELECT id, name FROM network_providers"))
            providers = [(row[0], row[1]) for row in provider_result.fetchall()]
            
            import random
            
            for i in range(num_records):
                location_id = random.choice(location_ids)
                provider_id, provider_name = random.choice(providers)
                
                # Generate realistic connectivity data
                network_type = random.choice(["2G", "3G", "4G", "5G"])
                signal_strength = random.choice(["poor", "fair", "good", "excellent"])
                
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
                
                # Random timestamp within last 30 days
                timestamp = datetime.now() - timedelta(days=random.randint(0, 30))
                
                await conn.execute(
                    text("""
                        INSERT INTO connectivity_data 
                        (id, location_id, provider_id, signal_strength, network_type, 
                         download_speed, upload_speed, latency, provider, quality_score, 
                         timestamp, weather_condition, time_of_day, user_reported)
                        VALUES (:id, :location_id, :provider_id, :signal_strength, :network_type,
                                :download_speed, :upload_speed, :latency, :provider, :quality_score,
                                :timestamp, :weather_condition, :time_of_day, :user_reported)
                    """),
                    {
                        "id": str(uuid.uuid4()),
                        "location_id": location_id,
                        "provider_id": provider_id,
                        "signal_strength": signal_strength,
                        "network_type": network_type,
                        "download_speed": download_speed,
                        "upload_speed": upload_speed,
                        "latency": latency,
                        "provider": provider_name,
                        "quality_score": quality_score,
                        "timestamp": timestamp,
                        "weather_condition": random.choice(["sunny", "cloudy", "rainy", "stormy"]),
                        "time_of_day": random.choice(["morning", "afternoon", "evening", "night"]),
                        "user_reported": random.choice([True, False])
                    }
                )
        
        print(f"✅ Seeded {num_records} connectivity records")
    
    async def seed_ussd_reports(self, num_reports: int = 100):
        """Seed USSD report data"""
        print(f"Seeding {num_reports} USSD reports...")
        
        async with self.engine.begin() as conn:
            location_result = await conn.execute(text("SELECT id FROM locations"))
            location_ids = [row[0] for row in location_result.fetchall()]
            
            import random
            
            for i in range(num_reports):
                location_id = random.choice(location_ids)
                phone_number = f"+254{random.randint(700000000, 799999999)}"
                issue_type = random.choice(ISSUE_TYPES)
                severity = random.choice(["low", "medium", "high", "critical"])
                status = random.choice(["new", "in_progress", "resolved", "closed"])
                
                reported_at = datetime.now() - timedelta(days=random.randint(0, 30))
                resolved_at = None
                if status in ["resolved", "closed"]:
                    resolved_at = reported_at + timedelta(hours=random.randint(1, 72))
                
                await conn.execute(
                    text("""
                        INSERT INTO ussd_reports 
                        (id, phone_number, session_id, issue_type, location_id, 
                         description, severity, status, source, reported_at, resolved_at, metadata)
                        VALUES (:id, :phone_number, :session_id, :issue_type, :location_id,
                                :description, :severity, :status, :source, :reported_at, :resolved_at, :metadata)
                    """),
                    {
                        "id": str(uuid.uuid4()),
                        "phone_number": phone_number,
                        "session_id": f"USSD_{random.randint(100000, 999999)}",
                        "issue_type": issue_type,
                        "location_id": location_id,
                        "description": f"User reported {issue_type.lower()} in the area",
                        "severity": severity,
                        "status": status,
                        "source": "ussd",
                        "reported_at": reported_at,
                        "resolved_at": resolved_at,
                        "metadata": json.dumps({"user_agent": "USSD", "session_duration": random.randint(30, 300)})
                    }
                )
        
        print(f"✅ Seeded {num_reports} USSD reports")
    
    async def seed_alerts(self, num_alerts: int = 50):
        """Seed alert data"""
        print(f"Seeding {num_alerts} alerts...")
        
        async with self.engine.begin() as conn:
            location_result = await conn.execute(text("SELECT id FROM locations"))
            location_ids = [row[0] for row in location_result.fetchall()]
            
            import random
            
            for i in range(num_alerts):
                location_id = random.choice(location_ids)
                alert_type = random.choice(ALERT_TYPES)
                severity = random.choice(["low", "medium", "high", "critical"])
                is_active = random.choice([True, False])
                
                created_at = datetime.now() - timedelta(days=random.randint(0, 30))
                resolved_at = None
                if not is_active:
                    resolved_at = created_at + timedelta(hours=random.randint(1, 48))
                
                title = f"{alert_type.replace('_', ' ').title()} Alert"
                message = f"Network {alert_type.replace('_', ' ')} detected in the area. Please check your connectivity."
                
                await conn.execute(
                    text("""
                        INSERT INTO alerts 
                        (id, location_id, alert_type, title, message, severity, is_active,
                         affected_providers, estimated_resolution, created_at, resolved_at)
                        VALUES (:id, :location_id, :alert_type, :title, :message, :severity, :is_active,
                                :affected_providers, :estimated_resolution, :created_at, :resolved_at)
                    """),
                    {
                        "id": str(uuid.uuid4()),
                        "location_id": location_id,
                        "alert_type": alert_type,
                        "title": title,
                        "message": message,
                        "severity": severity,
                        "is_active": is_active,
                        "affected_providers": json.dumps(random.sample(["Safaricom", "Airtel Kenya", "Telkom Kenya"], random.randint(1, 3))),
                        "estimated_resolution": created_at + timedelta(hours=random.randint(1, 24)) if is_active else None,
                        "created_at": created_at,
                        "resolved_at": resolved_at
                    }
                )
        
        print(f"✅ Seeded {num_alerts} alerts")
    
    async def seed_admin_user(self):
        """Seed admin user"""
        print("Seeding admin user...")
        
        async with self.engine.begin() as conn:
            # Check if admin user exists
            result = await conn.execute(
                text("SELECT id FROM users WHERE username = 'admin'")
            )
            if result.fetchone():
                print("Admin user already exists")
                return
            
            # Create admin user (password: admin123)
            import bcrypt
            password_hash = bcrypt.hashpw("admin123".encode('utf-8'), bcrypt.gensalt()).decode('utf-8')
            
            await conn.execute(
                text("""
                    INSERT INTO users 
                    (id, username, email, password_hash, role, is_active, is_verified)
                    VALUES (:id, :username, :email, :password_hash, :role, :is_active, :is_verified)
                """),
                {
                    "id": str(uuid.uuid4()),
                    "username": "admin",
                    "email": "admin@srca.com",
                    "password_hash": password_hash,
                    "role": "admin",
                    "is_active": True,
                    "is_verified": True
                }
            )
        
        print("✅ Seeded admin user (username: admin, password: admin123)")
    
    async def seed_all(self):
        """Seed all data"""
        print("🌱 Starting data seeding...")
        
        await self.seed_locations()
        await self.seed_network_providers()
        await self.seed_connectivity_data(500)
        await self.seed_ussd_reports(100)
        await self.seed_alerts(50)
        await self.seed_admin_user()
        
        print("🎉 Data seeding completed!")
    
    async def close(self):
        """Close database connection"""
        await self.engine.dispose()


async def main():
    """Main seeder runner"""
    import argparse
    import sys
    from pathlib import Path
    
    # Add parent directory to path
    sys.path.append(str(Path(__file__).parent.parent))
    
    from core.config import get_settings
    settings = get_settings()
    
    parser = argparse.ArgumentParser(description="SRCA Data Seeder")
    parser.add_argument("--database-url", help="Database URL", default=settings.database_url)
    parser.add_argument("--locations", action="store_true", help="Seed locations only")
    parser.add_argument("--providers", action="store_true", help="Seed providers only")
    parser.add_argument("--connectivity", type=int, help="Seed connectivity data (specify count)")
    parser.add_argument("--reports", type=int, help="Seed USSD reports (specify count)")
    parser.add_argument("--alerts", type=int, help="Seed alerts (specify count)")
    parser.add_argument("--admin", action="store_true", help="Seed admin user only")
    
    args = parser.parse_args()
    
    seeder = DataSeeder(args.database_url)
    
    try:
        if args.locations:
            await seeder.seed_locations()
        elif args.providers:
            await seeder.seed_network_providers()
        elif args.connectivity:
            await seeder.seed_connectivity_data(args.connectivity)
        elif args.reports:
            await seeder.seed_ussd_reports(args.reports)
        elif args.alerts:
            await seeder.seed_alerts(args.alerts)
        elif args.admin:
            await seeder.seed_admin_user()
        else:
            await seeder.seed_all()
    finally:
        await seeder.close()


if __name__ == "__main__":
    asyncio.run(main())