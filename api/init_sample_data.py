#!/usr/bin/env python3
"""
Initialize SRCA database with sample data as documented in SRCA-docs.txt
Creates 500+ connectivity data points for 5 Kenyan locations
"""

import asyncio
import uuid
from datetime import datetime, timedelta
import random
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from models.database import Base, Location, ConnectivityData, Alert, USSDReport
from core.config import settings

# Sample locations from documentation
SAMPLE_LOCATIONS = [
    {"name": "Kibera", "latitude": -1.3133, "longitude": 36.7833, "population": 250000},
    {"name": "Mathare", "latitude": -1.2581, "longitude": 36.8567, "population": 200000},
    {"name": "Mukuru", "latitude": -1.3167, "longitude": 36.8833, "population": 100000},
    {"name": "Kawangware", "latitude": -1.2833, "longitude": 36.7333, "population": 150000},
    {"name": "Dandora", "latitude": -1.2500, "longitude": 36.8833, "population": 80000},
]

PROVIDERS = ["Safaricom", "Airtel", "Telkom"]
NETWORK_TYPES = ["2G", "3G", "4G", "5G"]
ISSUE_TYPES = ["No Signal", "Slow Internet", "High Cost", "Outage", "Poor Calls"]

def create_sample_data():
    """Create sample data as documented in SRCA-docs.txt"""
    
    # Create database engine
    engine = create_engine(settings.DATABASE_URL.replace("+asyncpg", ""))
    Base.metadata.create_all(bind=engine)
    
    SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
    db = SessionLocal()
    
    try:
        # Create locations
        location_ids = []
        for loc_data in SAMPLE_LOCATIONS:
            location = Location(**loc_data)
            db.add(location)
            db.flush()
            location_ids.append(location.id)
        
        # Create 500+ connectivity data points
        for i in range(520):
            location_id = random.choice(location_ids)
            provider = random.choice(PROVIDERS)
            network_type = random.choice(NETWORK_TYPES)
            
            # Realistic signal strength based on network type
            if network_type == "5G":
                signal_range = (-60, -40)
                speed_multiplier = 3.0
            elif network_type == "4G":
                signal_range = (-80, -60)
                speed_multiplier = 2.0
            elif network_type == "3G":
                signal_range = (-100, -80)
                speed_multiplier = 1.0
            else:  # 2G
                signal_range = (-120, -100)
                speed_multiplier = 0.3
            
            signal_strength = f"{random.randint(*signal_range)}dBm"
            download_speed = round(random.uniform(1.0, 25.0) * speed_multiplier, 2)
            upload_speed = round(download_speed * 0.3, 2)
            latency = random.randint(50, 300)
            quality_score = min(100, max(0, (download_speed * 10) - (latency / 10)))
            
            connectivity_data = ConnectivityData(
                location_id=location_id,
                signal_strength=signal_strength,
                network_type=network_type,
                download_speed=download_speed,
                upload_speed=upload_speed,
                latency=latency,
                provider=provider,
                quality_score=quality_score,
                timestamp=datetime.utcnow() - timedelta(days=random.randint(0, 30))
            )
            db.add(connectivity_data)
        
        # Create 10+ sample alerts
        for i in range(12):
            location_id = random.choice(location_ids)
            alert_types = ["outage", "poor_signal", "high_latency", "maintenance"]
            alert_type = random.choice(alert_types)
            
            alert = Alert(
                location_id=location_id,
                alert_type=alert_type,
                message=f"Network {alert_type} detected in area",
                severity=random.choice(["low", "medium", "high"]),
                is_active=random.choice([True, False]),
                created_at=datetime.utcnow() - timedelta(days=random.randint(0, 7))
            )
            db.add(alert)
        
        # Create sample USSD reports
        for i in range(25):
            phone_number = f"+254{random.randint(700000000, 799999999)}"
            issue_type = random.choice(ISSUE_TYPES)
            
            ussd_report = USSDReport(
                phone_number=phone_number,
                issue_type=issue_type,
                session_id=f"session_{uuid.uuid4().hex[:8]}",
                reported_at=datetime.utcnow() - timedelta(days=random.randint(0, 14)),
                status=random.choice(["new", "investigating", "resolved"])
            )
            db.add(ussd_report)
        
        db.commit()
        print("✅ Sample data created successfully!")
        print(f"   - {len(SAMPLE_LOCATIONS)} locations")
        print(f"   - 520+ connectivity data points")
        print(f"   - 12 alerts")
        print(f"   - 25 USSD reports")
        
    except Exception as e:
        db.rollback()
        print(f"❌ Error creating sample data: {e}")
    finally:
        db.close()

if __name__ == "__main__":
    create_sample_data()