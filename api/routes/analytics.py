"""Analytics routes"""

from typing import List
from fastapi import APIRouter, Depends
from pydantic import BaseModel
from core.auth import get_current_user

router = APIRouter()


class ProviderStats(BaseModel):
    provider: str
    count: int


class RecentReport(BaseModel):
    id: str
    location: str
    signal_strength: int
    provider: str
    timestamp: str


class DashboardStats(BaseModel):
    total_locations: int
    total_data_points: int
    active_alerts: int
    avg_signal_strength: int
    top_providers: List[ProviderStats]
    recent_reports: List[RecentReport]


@router.get("/dashboard", response_model=DashboardStats)
async def get_dashboard_stats(current_user: dict = Depends(get_current_user)):
    """Get dashboard statistics"""
    return DashboardStats(
        total_locations=25,
        total_data_points=1250,
        active_alerts=3,
        avg_signal_strength=-75,
        top_providers=[
            ProviderStats(provider="Safaricom", count=450),
            ProviderStats(provider="Airtel", count=320),
            ProviderStats(provider="MTN", count=280),
        ],
        recent_reports=[
            RecentReport(
                id="1",
                location="Nairobi Central",
                signal_strength=-65,
                provider="Safaricom",
                timestamp="2024-01-15T10:30:00Z",
            ),
            RecentReport(
                id="2",
                location="Kibera",
                signal_strength=-78,
                provider="Airtel",
                timestamp="2024-01-15T09:15:00Z",
            ),
        ],
    )


@router.get("/dashboard/summary")
async def get_dashboard_summary(current_user: dict = Depends(get_current_user)):
    return {
        "total_locations": 5,
        "active_alerts": 3,
        "avg_quality_score": 7.2,
        "total_reports": 1247,
    }


@router.get("/heatmap/")
async def get_heatmap_data(current_user: dict = Depends(get_current_user)):
    return {
        "heatmap_data": [
            {"lat": -1.2921, "lng": 36.8219, "intensity": 0.8, "location": "Kibera"}
        ]
    }


@router.get("/predictions/")
async def get_ai_predictions(current_user: dict = Depends(get_current_user)):
    return {
        "predictions": [
            {"location": "Kibera", "predicted_quality": "good", "confidence": 85}
        ]
    }
