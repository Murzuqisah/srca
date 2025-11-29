"""Alert management routes"""

from typing import List, Optional
from datetime import datetime, timedelta
from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from core.auth import get_current_user
from services.sms_service import sms_service

router = APIRouter()

class Alert(BaseModel):
    id: str
    location: str
    alert_type: str
    message: str
    severity: str
    created_at: str
    is_active: bool
    affected_users: int

class CreateAlert(BaseModel):
    location: str
    alert_type: str
    message: str
    severity: str = "medium"

# Sample alerts data
SAMPLE_ALERTS = [
    {
        "id": "1",
        "location": "Kibera",
        "alert_type": "outage",
        "message": "Network outage reported in Kibera area. Technicians dispatched.",
        "severity": "high",
        "created_at": "2024-01-15T08:30:00Z",
        "is_active": True,
        "affected_users": 1200
    },
    {
        "id": "2", 
        "location": "Mathare",
        "alert_type": "slow_speed",
        "message": "Reduced internet speeds detected in Mathare. Investigating cause.",
        "severity": "medium",
        "created_at": "2024-01-15T10:15:00Z",
        "is_active": True,
        "affected_users": 800
    },
    {
        "id": "3",
        "location": "Mukuru",
        "alert_type": "maintenance",
        "message": "Scheduled maintenance completed in Mukuru. Service restored.",
        "severity": "low",
        "created_at": "2024-01-14T16:45:00Z",
        "is_active": False,
        "affected_users": 600
    }
]

@router.get("/", response_model=List[Alert])
async def get_alerts(
    active_only: bool = True,
    location: Optional[str] = None,
    current_user: dict = Depends(get_current_user)
):
    """Get alerts with optional filtering"""
    alerts = SAMPLE_ALERTS.copy()
    
    if active_only:
        alerts = [alert for alert in alerts if alert["is_active"]]
    
    if location:
        alerts = [alert for alert in alerts if alert["location"].lower() == location.lower()]
    
    return [Alert(**alert) for alert in alerts]

@router.post("/", response_model=Alert)
async def create_alert(
    alert_data: CreateAlert,
    current_user: dict = Depends(get_current_user)
):
    """Create a new alert"""
    new_alert = {
        "id": str(len(SAMPLE_ALERTS) + 1),
        "location": alert_data.location,
        "alert_type": alert_data.alert_type,
        "message": alert_data.message,
        "severity": alert_data.severity,
        "created_at": datetime.utcnow().isoformat() + "Z",
        "is_active": True,
        "affected_users": 500  # Default estimate
    }
    
    SAMPLE_ALERTS.append(new_alert)
    
    # Send SMS notification for high severity alerts
    if alert_data.severity == "high":
        await sms_service.send_sms(
            ["+254700000000"],  # Demo phone number
            f"SRCA Alert: {alert_data.message} Location: {alert_data.location}"
        )
    
    return Alert(**new_alert)

@router.put("/{alert_id}/resolve")
async def resolve_alert(
    alert_id: str,
    current_user: dict = Depends(get_current_user)
):
    """Mark an alert as resolved"""
    alert = next((alert for alert in SAMPLE_ALERTS if alert["id"] == alert_id), None)
    if not alert:
        raise HTTPException(status_code=404, detail="Alert not found")
    
    alert["is_active"] = False
    
    return {"message": "Alert resolved successfully", "alert_id": alert_id}

@router.get("/stats")
async def get_alert_stats(current_user: dict = Depends(get_current_user)):
    """Get alert statistics"""
    total_alerts = len(SAMPLE_ALERTS)
    active_alerts = len([alert for alert in SAMPLE_ALERTS if alert["is_active"]])
    
    # Severity breakdown
    severity_counts = {"high": 0, "medium": 0, "low": 0}
    for alert in SAMPLE_ALERTS:
        if alert["is_active"]:
            severity_counts[alert["severity"]] += 1
    
    # Recent alerts (last 24 hours)
    recent_threshold = datetime.utcnow() - timedelta(hours=24)
    recent_alerts = [
        alert for alert in SAMPLE_ALERTS 
        if datetime.fromisoformat(alert["created_at"].replace("Z", "")) > recent_threshold
    ]
    
    return {
        "total_alerts": total_alerts,
        "active_alerts": active_alerts,
        "resolved_alerts": total_alerts - active_alerts,
        "severity_breakdown": severity_counts,
        "recent_alerts_24h": len(recent_alerts),
        "total_affected_users": sum(alert["affected_users"] for alert in SAMPLE_ALERTS if alert["is_active"])
    }