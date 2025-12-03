"""Alerts and SMS routes"""

from typing import List
from fastapi import APIRouter, Depends
from pydantic import BaseModel
from core.auth import get_current_user, get_admin_user

router = APIRouter()


class SMSRequest(BaseModel):
    recipients: List[str]
    message: str


class SMSResponse(BaseModel):
    message: str
    recipients: List[str]
    status: str


@router.post("/send-sms", response_model=SMSResponse)
async def send_sms(request: SMSRequest, current_user: dict = Depends(get_admin_user)):
    """Send SMS alert"""
    # Mock SMS sending for now
    return SMSResponse(
        message="SMS sent successfully", recipients=request.recipients, status="sent"
    )


@router.get("/")
async def get_alerts(current_user: dict = Depends(get_current_user)):
    """Get alerts list"""
    return {
        "alerts": [
            {
                "id": "1",
                "type": "coverage_issue",
                "location": "Nairobi",
                "message": "Poor signal reported",
                "timestamp": "2024-01-15T10:30:00Z",
                "status": "active",
            }
        ]
    }
