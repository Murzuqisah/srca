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


class CoverageTrendPoint(BaseModel):
    month: str
    coverage: int
    target: int


class SchoolPerformancePoint(BaseModel):
    time: str
    speed: int
    signal: int


class SchoolUsagePoint(BaseModel):
    hour: str
    users: int
    bandwidth: int


class SchoolMetrics(BaseModel):
    performance_data: List[SchoolPerformancePoint]
    usage_data: List[SchoolUsagePoint]


class CommunityReport(BaseModel):
    title: str
    author: str
    time: str
    votes: int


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


@router.get("/coverage-trend", response_model=List[CoverageTrendPoint])
async def get_coverage_trend(current_user: dict = Depends(get_current_user)):
    return [
        CoverageTrendPoint(month="Jan", coverage=45, target=50),
        CoverageTrendPoint(month="Feb", coverage=48, target=55),
        CoverageTrendPoint(month="Mar", coverage=52, target=60),
        CoverageTrendPoint(month="Apr", coverage=58, target=65),
        CoverageTrendPoint(month="May", coverage=67, target=70),
    ]


@router.get("/school-metrics", response_model=SchoolMetrics)
async def get_school_metrics(current_user: dict = Depends(get_current_user)):
    return SchoolMetrics(
        performance_data=[
            SchoolPerformancePoint(time="08:00", speed=35, signal=75),
            SchoolPerformancePoint(time="09:00", speed=42, signal=78),
            SchoolPerformancePoint(time="10:00", speed=48, signal=82),
            SchoolPerformancePoint(time="11:00", speed=52, signal=85),
            SchoolPerformancePoint(time="12:00", speed=45, signal=80),
            SchoolPerformancePoint(time="13:00", speed=38, signal=76),
        ],
        usage_data=[
            SchoolUsagePoint(hour="08:00", users=120, bandwidth=15),
            SchoolUsagePoint(hour="09:00", users=180, bandwidth=28),
            SchoolUsagePoint(hour="10:00", users=220, bandwidth=42),
            SchoolUsagePoint(hour="11:00", users=240, bandwidth=55),
            SchoolUsagePoint(hour="12:00", users=200, bandwidth=38),
            SchoolUsagePoint(hour="13:00", users=150, bandwidth=22),
        ],
    )


@router.get("/community-reports", response_model=List[CommunityReport])
async def get_community_reports(current_user: dict = Depends(get_current_user)):
    return [
        CommunityReport(
            title="No Signal in School Area",
            author="John M.",
            time="2 hours ago",
            votes=12,
        ),
        CommunityReport(
            title="Slow Internet During Peak Hours",
            author="Mary K.",
            time="5 hours ago",
            votes=8,
        ),
        CommunityReport(
            title="Network Outage Yesterday",
            author="Ahmed H.",
            time="1 day ago",
            votes=15,
        ),
    ]
