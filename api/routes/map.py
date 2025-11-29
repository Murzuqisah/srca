"""Map and location routes"""

from typing import List, Dict, Any
import logging
from fastapi import APIRouter, Depends, HTTPException
from fastapi.responses import JSONResponse
from pydantic import BaseModel
from core.auth import get_current_user
from services.vertex_ai import VertexAIService

logger = logging.getLogger(__name__)

router = APIRouter()

class LocationData(BaseModel):
    id: str
    name: str
    latitude: float
    longitude: float
    quality_score: float
    provider: str
    reports_count: int
    last_updated: str

class HeatmapPoint(BaseModel):
    lat: float
    lng: float
    intensity: float
    location: str

# Sample Kenyan locations data
SAMPLE_LOCATIONS = [
    {
        "id": "1",
        "name": "Kibera",
        "latitude": -1.3133,
        "longitude": 36.7833,
        "quality_score": 6.5,
        "provider": "Safaricom",
        "reports_count": 23,
        "last_updated": "2024-01-15T10:30:00Z"
    },
    {
        "id": "2", 
        "name": "Mathare",
        "latitude": -1.2581,
        "longitude": 36.8567,
        "quality_score": 7.2,
        "provider": "Airtel",
        "reports_count": 15,
        "last_updated": "2024-01-15T09:15:00Z"
    },
    {
        "id": "3",
        "name": "Mukuru",
        "latitude": -1.3167,
        "longitude": 36.8833,
        "quality_score": 5.8,
        "provider": "Telkom",
        "reports_count": 31,
        "last_updated": "2024-01-15T08:45:00Z"
    },
    {
        "id": "4",
        "name": "Kawangware", 
        "latitude": -1.2833,
        "longitude": 36.7333,
        "quality_score": 8.1,
        "provider": "Safaricom",
        "reports_count": 8,
        "last_updated": "2024-01-15T11:20:00Z"
    },
    {
        "id": "5",
        "name": "Dandora",
        "latitude": -1.2500,
        "longitude": 36.8833,
        "quality_score": 6.9,
        "provider": "Airtel", 
        "reports_count": 19,
        "last_updated": "2024-01-15T07:30:00Z"
    }
]

@router.get("/locations", response_model=List[LocationData])
async def get_locations(current_user: dict = Depends(get_current_user)):
    """Get all monitored locations"""
    try:
        return [LocationData(**location) for location in SAMPLE_LOCATIONS]
    except Exception as e:
        return JSONResponse(
            status_code=200,
            content={"success": False, "error": "Location service unavailable", "data": []}
        )

@router.get("/heatmap", response_model=List[HeatmapPoint])
async def get_heatmap_data(current_user: dict = Depends(get_current_user)):
    """Get heatmap data for coverage visualization"""
    try:
        heatmap_points = []
        for location in SAMPLE_LOCATIONS:
            intensity = location["quality_score"] / 10.0  # Normalize to 0-1
            heatmap_points.append(HeatmapPoint(
                lat=location["latitude"],
                lng=location["longitude"], 
                intensity=intensity,
                location=location["name"]
            ))
        return heatmap_points
    except Exception as e:
        logger.error(f"Heatmap data error: {e}")
        return JSONResponse(
            status_code=200,
            content={"success": False, "error": "Heatmap service unavailable", "data": []}
        )

@router.get("/location/{location_id}")
async def get_location_details(location_id: str, current_user: dict = Depends(get_current_user)):
    """Get detailed information for a specific location"""
    try:
        location = next((loc for loc in SAMPLE_LOCATIONS if loc["id"] == location_id), None)
        if not location:
            raise HTTPException(status_code=404, detail="Location not found")
        
        # Get AI insights for this location
        try:
            ai_insights = await VertexAIService.get_enhanced_location_insights(
                location["name"],
                location["latitude"],
                location["longitude"]
            )
        except Exception as e:
            # Fallback if AI service fails
            ai_insights = {
                "error": "AI insights temporarily unavailable",
                "basic_info": f"Location: {location['name']}"
            }
        
        return {
            **location,
            "ai_insights": ai_insights
        }
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Location details error: {e}")
        return JSONResponse(
            status_code=200,
            content={"success": False, "error": "Location details unavailable"}
        )

@router.get("/coverage/summary")
async def get_coverage_summary(current_user: dict = Depends(get_current_user)):
    """Get overall coverage summary statistics"""
    total_locations = len(SAMPLE_LOCATIONS)
    avg_quality = sum(loc["quality_score"] for loc in SAMPLE_LOCATIONS) / total_locations
    total_reports = sum(loc["reports_count"] for loc in SAMPLE_LOCATIONS)
    
    # Provider distribution
    providers = {}
    for location in SAMPLE_LOCATIONS:
        provider = location["provider"]
        providers[provider] = providers.get(provider, 0) + 1
    
    return {
        "total_locations": total_locations,
        "average_quality": round(avg_quality, 1),
        "total_reports": total_reports,
        "provider_distribution": providers,
        "coverage_status": "Good" if avg_quality >= 7 else "Fair" if avg_quality >= 5 else "Poor"
    }