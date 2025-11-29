#!/usr/bin/env python3
"""
SQLite SRCA API Server
FastAPI application for Smart Rural Connectivity Assist using SQLite
"""

import os
import sqlite3
from datetime import datetime, timedelta
from typing import List, Optional
import uuid
import json

import bcrypt
from fastapi import FastAPI, HTTPException, Depends, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import uvicorn

# Database configuration
DB_PATH = "srca.db"

# Initialize FastAPI app
app = FastAPI(
    title="SRCA API (SQLite)",
    description="Smart Rural Connectivity Assist API with SQLite backend",
    version="1.0.0"
)

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Security
security = HTTPBearer()

# Pydantic models
class LocationResponse(BaseModel):
    id: str
    name: str
    latitude: float
    longitude: float
    population: int
    region: str
    country: str
    created_at: str

class ConnectivityResponse(BaseModel):
    id: str
    location_id: str
    signal_strength: str
    network_type: str
    download_speed: float
    upload_speed: float
    latency: float
    provider: str
    quality_score: float
    timestamp: str

class AlertResponse(BaseModel):
    id: str
    location_id: str
    alert_type: str
    title: str
    message: str
    severity: str
    is_active: bool
    created_at: str

class USSDReportCreate(BaseModel):
    phone_number: str
    issue_type: str
    location_name: Optional[str] = None
    description: str
    severity: str = "medium"

class ConnectivityCreate(BaseModel):
    location_id: str
    signal_strength: str
    network_type: str
    download_speed: float
    upload_speed: float
    latency: float
    provider: str

# Database connection
def get_db_connection():
    """Get SQLite database connection"""
    try:
        conn = sqlite3.connect(DB_PATH)
        conn.row_factory = sqlite3.Row  # Enable dict-like access
        return conn
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Database connection failed: {str(e)}")

# Routes
@app.get("/")
async def root():
    """Root endpoint"""
    return {
        "message": "SRCA API - Smart Rural Connectivity Assist (SQLite)",
        "version": "1.0.0",
        "status": "running",
        "database": "SQLite",
        "endpoints": {
            "locations": "/locations",
            "connectivity": "/connectivity",
            "alerts": "/alerts",
            "ussd": "/ussd",
            "analytics": "/analytics/summary",
            "docs": "/docs"
        }
    }

@app.get("/health")
async def health_check():
    """Health check endpoint"""
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute("SELECT 1")
        cursor.close()
        conn.close()
        return {"status": "healthy", "database": "connected", "type": "SQLite"}
    except Exception as e:
        return {"status": "unhealthy", "database": "disconnected", "error": str(e)}

@app.get("/locations", response_model=List[LocationResponse])
async def get_locations():
    """Get all locations"""
    conn = get_db_connection()
    cursor = conn.cursor()
    
    try:
        cursor.execute("SELECT * FROM locations ORDER BY name")
        locations = cursor.fetchall()
        return [dict(location) for location in locations]
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
    finally:
        cursor.close()
        conn.close()

@app.get("/locations/{location_id}", response_model=LocationResponse)
async def get_location(location_id: str):
    """Get specific location"""
    conn = get_db_connection()
    cursor = conn.cursor()
    
    try:
        cursor.execute("SELECT * FROM locations WHERE id = ?", (location_id,))
        location = cursor.fetchone()
        if not location:
            raise HTTPException(status_code=404, detail="Location not found")
        return dict(location)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
    finally:
        cursor.close()
        conn.close()

@app.get("/connectivity", response_model=List[ConnectivityResponse])
async def get_connectivity_data(location_id: Optional[str] = None, limit: int = 100):
    """Get connectivity data"""
    conn = get_db_connection()
    cursor = conn.cursor()
    
    try:
        if location_id:
            cursor.execute("""
                SELECT * FROM connectivity_data 
                WHERE location_id = ? 
                ORDER BY timestamp DESC 
                LIMIT ?
            """, (location_id, limit))
        else:
            cursor.execute("""
                SELECT * FROM connectivity_data 
                ORDER BY timestamp DESC 
                LIMIT ?
            """, (limit,))
        
        data = cursor.fetchall()
        return [dict(item) for item in data]
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
    finally:
        cursor.close()
        conn.close()

@app.post("/connectivity")
async def create_connectivity_data(data: ConnectivityCreate):
    """Create new connectivity data"""
    conn = get_db_connection()
    cursor = conn.cursor()
    
    try:
        # Calculate quality score
        quality_score = calculate_quality_score(
            data.signal_strength, 
            data.download_speed, 
            data.upload_speed, 
            data.latency
        )
        
        new_id = str(uuid.uuid4())
        cursor.execute("""
            INSERT INTO connectivity_data 
            (id, location_id, signal_strength, network_type, download_speed, 
             upload_speed, latency, provider, quality_score, timestamp)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """, (
            new_id,
            data.location_id,
            data.signal_strength,
            data.network_type,
            data.download_speed,
            data.upload_speed,
            data.latency,
            data.provider,
            quality_score,
            datetime.now().isoformat()
        ))
        
        conn.commit()
        
        return {"id": new_id, "message": "Connectivity data created successfully"}
    except Exception as e:
        conn.rollback()
        raise HTTPException(status_code=500, detail=str(e))
    finally:
        cursor.close()
        conn.close()

@app.get("/alerts", response_model=List[AlertResponse])
async def get_alerts(active_only: bool = True):
    """Get alerts"""
    conn = get_db_connection()
    cursor = conn.cursor()
    
    try:
        if active_only:
            cursor.execute("""
                SELECT * FROM alerts 
                WHERE is_active = 1 
                ORDER BY created_at DESC
            """)
        else:
            cursor.execute("SELECT * FROM alerts ORDER BY created_at DESC")
        
        alerts = cursor.fetchall()
        return [dict(alert) for alert in alerts]
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
    finally:
        cursor.close()
        conn.close()

@app.post("/ussd/report")
async def create_ussd_report(report: USSDReportCreate):
    """Create USSD report (*123*1#)"""
    conn = get_db_connection()
    cursor = conn.cursor()
    
    try:
        # Find location if provided
        location_id = None
        if report.location_name:
            cursor.execute(
                "SELECT id FROM locations WHERE name LIKE ? LIMIT 1", 
                (f"%{report.location_name}%",)
            )
            result = cursor.fetchone()
            if result:
                location_id = result[0]
        
        # Create USSD report
        report_id = str(uuid.uuid4())
        cursor.execute("""
            INSERT INTO ussd_reports 
            (id, phone_number, issue_type, location_id, description, severity, status, reported_at)
            VALUES (?, ?, ?, ?, ?, ?, 'new', ?)
        """, (
            report_id,
            report.phone_number,
            report.issue_type,
            location_id,
            report.description,
            report.severity,
            datetime.now().isoformat()
        ))
        
        conn.commit()
        
        # Create alert if severity is high
        if report.severity in ["high", "critical"]:
            create_alert_from_report(cursor, conn, report_id, location_id, report)
        
        return {
            "id": report_id,
            "message": "Report submitted successfully. Thank you for helping improve connectivity!",
            "ussd_response": f"Report #{report_id[:8]} received. SMS confirmation sent to {report.phone_number}"
        }
    except Exception as e:
        conn.rollback()
        raise HTTPException(status_code=500, detail=str(e))
    finally:
        cursor.close()
        conn.close()

@app.get("/analytics/summary")
async def get_analytics_summary():
    """Get analytics summary"""
    conn = get_db_connection()
    cursor = conn.cursor()
    
    try:
        # Get basic stats
        cursor.execute("SELECT COUNT(*) as total_locations FROM locations")
        total_locations = cursor.fetchone()[0]
        
        cursor.execute("SELECT COUNT(*) as total_reports FROM connectivity_data")
        total_reports = cursor.fetchone()[0]
        
        cursor.execute("SELECT COUNT(*) as active_alerts FROM alerts WHERE is_active = 1")
        active_alerts = cursor.fetchone()[0]
        
        cursor.execute("SELECT AVG(quality_score) as avg_quality FROM connectivity_data")
        avg_quality = cursor.fetchone()[0] or 0
        
        # Get provider stats
        cursor.execute("""
            SELECT provider, COUNT(*) as reports, AVG(quality_score) as avg_quality
            FROM connectivity_data 
            GROUP BY provider
            ORDER BY reports DESC
        """)
        provider_stats = cursor.fetchall()
        
        return {
            "summary": {
                "total_locations": total_locations,
                "total_reports": total_reports,
                "active_alerts": active_alerts,
                "avg_quality_score": round(float(avg_quality), 2)
            },
            "provider_stats": [dict(stat) for stat in provider_stats]
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
    finally:
        cursor.close()
        conn.close()

@app.get("/ussd/reports")
async def get_ussd_reports(limit: int = 50):
    """Get USSD reports"""
    conn = get_db_connection()
    cursor = conn.cursor()
    
    try:
        cursor.execute("""
            SELECT ur.*, l.name as location_name 
            FROM ussd_reports ur
            LEFT JOIN locations l ON ur.location_id = l.id
            ORDER BY ur.reported_at DESC
            LIMIT ?
        """, (limit,))
        
        reports = cursor.fetchall()
        return [dict(report) for report in reports]
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
    finally:
        cursor.close()
        conn.close()

# Helper functions
def calculate_quality_score(signal_strength: str, download_speed: float, upload_speed: float, latency: float) -> float:
    """Calculate connectivity quality score"""
    signal_scores = {"poor": 20, "fair": 50, "good": 75, "excellent": 95}
    signal_score = signal_scores.get(signal_strength, 50)
    
    # Speed score (0-100)
    speed_score = min(100, (download_speed / 50) * 100)
    
    # Latency score (lower is better)
    latency_score = max(0, 100 - (latency / 2))
    
    # Weighted average
    quality_score = (signal_score * 0.4) + (speed_score * 0.4) + (latency_score * 0.2)
    return round(quality_score, 2)

def create_alert_from_report(cursor, conn, report_id: str, location_id: str, report: USSDReportCreate):
    """Create alert from high-severity USSD report"""
    try:
        cursor.execute("""
            INSERT INTO alerts 
            (id, location_id, alert_type, title, message, severity, is_active, created_at)
            VALUES (?, ?, 'outage', ?, ?, ?, 1, ?)
        """, (
            str(uuid.uuid4()),
            location_id,
            f"Connectivity Issue Reported",
            f"Issue reported via USSD: {report.description}",
            report.severity,
            datetime.now().isoformat()
        ))
        conn.commit()
    except Exception as e:
        print(f"Error creating alert: {e}")

if __name__ == "__main__":
    if not os.path.exists(DB_PATH):
        print(f"❌ Database file '{DB_PATH}' not found!")
        print("Please run 'python sqlite_setup.py' first to create the database.")
        exit(1)
    
    print("🚀 Starting SRCA API Server (SQLite)...")
    print(f"📊 Database: SQLite ({DB_PATH})")
    print("🌐 API Documentation: http://localhost:8001/docs")
    print("🔗 Health Check: http://localhost:8001/health")
    print("📍 Locations: http://localhost:8001/locations")
    print("📊 Analytics: http://localhost:8001/analytics/summary")
    
    uvicorn.run(
        "sqlite_main:app",
        host="0.0.0.0",
        port=8001,
        reload=True,
        log_level="info"
    )