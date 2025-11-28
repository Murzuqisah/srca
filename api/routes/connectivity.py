"""Connectivity data routes"""

from fastapi import APIRouter, Depends
from pydantic import BaseModel
from core.auth import get_current_user

router = APIRouter()


class LocationRequest(BaseModel):
    name: str
    latitude: float
    longitude: float
    population: int = 0


class ConnectivityDataRequest(BaseModel):
    location_id: str
    signal_strength: float  # Changed from str to float for proper numeric handling
    network_type: str
    download_speed: float
    upload_speed: float
    latency: float
    provider: str


@router.post("/locations/")
async def add_location(request: LocationRequest, current_user: dict = Depends(get_current_user)):
    """Add new location"""
    return {
        "id": "123",
        "name": request.name,
        "latitude": request.latitude,
        "longitude": request.longitude,
        "population": request.population,
        "created_at": "2024-01-15T10:30:00Z",
    }


@router.get("/locations/")
async def get_locations(current_user: dict = Depends(get_current_user)):
    """Get all locations"""
    return {
        "locations": [
            {
                "id": "1",
                "name": "Nairobi Central",
                "latitude": -1.2921,
                "longitude": 36.8219,
                "population": 50000,
            }
        ]
    }


@router.post("/data/")
async def submit_connectivity_data(request: ConnectivityDataRequest, current_user: dict = Depends(get_current_user)):
    """Submit connectivity data"""
    return {
        "id": "456",
        "location_id": request.location_id,
        "signal_strength": request.signal_strength,
        "network_type": request.network_type,
        "download_speed": request.download_speed,
        "upload_speed": request.upload_speed,
        "latency": request.latency,
        "provider": request.provider,
        "timestamp": "2024-01-15T10:30:00Z",
    }
