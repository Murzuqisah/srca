"""Map and coverage routes"""

from typing import List
from fastapi import APIRouter, Depends
from pydantic import BaseModel
from core.auth import get_current_user

router = APIRouter()


class CellTower(BaseModel):
    id: str
    name: str
    latitude: float
    longitude: float
    provider: str
    signal_strength: int
    bandwidth: int
    technology: List[str]
    status: str
    coverage_radius: int


class CoverageZone(BaseModel):
    center_lat: float
    center_lng: float
    radius: int
    color: str
    provider: str
    coverage_quality: str
    signal_strength: int


class MapData(BaseModel):
    towers: List[CellTower]
    coverage_zones: List[CoverageZone]
    map_center: dict
    zoom_level: int


class UserCoverageRequest(BaseModel):
    latitude: float
    longitude: float
    phone_number: str = None


class Coverage(BaseModel):
    provider: str
    signal_strength: int
    bandwidth: float
    distance_to_tower: float
    technology: List[str]


class UserCoverageResponse(BaseModel):
    coverage: Coverage
    sms_sent: bool = False


@router.get("/towers")
async def get_towers(current_user: dict = Depends(get_current_user)):
    """Get cell tower data"""
    towers = [
        CellTower(
            id="1",
            name="Nairobi Central",
            latitude=-1.2921,
            longitude=36.8219,
            provider="Safaricom",
            signal_strength=-65,
            bandwidth=100,
            technology=["5G", "4G"],
            status="active",
            coverage_radius=5000,
        ),
        CellTower(
            id="2",
            name="Kibera",
            latitude=-1.3133,
            longitude=36.7892,
            provider="Airtel",
            signal_strength=-72,
            bandwidth=50,
            technology=["4G"],
            status="active",
            coverage_radius=3000,
        ),
        CellTower(
            id="3",
            name="Lagos Island",
            latitude=6.4541,
            longitude=3.3947,
            provider="MTN",
            signal_strength=-68,
            bandwidth=75,
            technology=["4G"],
            status="active",
            coverage_radius=4000,
        ),
        CellTower(
            id="4",
            name="Cape Town CBD",
            latitude=-33.9249,
            longitude=18.4241,
            provider="Vodacom",
            signal_strength=-60,
            bandwidth=120,
            technology=["5G", "4G"],
            status="active",
            coverage_radius=6000,
        ),
    ]
    return {"towers": towers}


@router.get("/map-data")
async def get_map_data(current_user: dict = Depends(get_current_user)):
    """Get complete map data"""
    towers_response = await get_towers()
    towers = towers_response["towers"]

    coverage_zones = [
        CoverageZone(
            center_lat=tower.latitude,
            center_lng=tower.longitude,
            radius=tower.coverage_radius,
            color="#00ff00" if tower.signal_strength > -70 else "#ffff00",
            provider=tower.provider,
            coverage_quality="excellent" if tower.signal_strength > -70 else "good",
            signal_strength=tower.signal_strength,
        )
        for tower in towers
    ]

    return MapData(
        towers=towers,
        coverage_zones=coverage_zones,
        map_center={"lat": -1.2921, "lng": 36.8219},
        zoom_level=10,
    )


@router.post("/user-coverage", response_model=UserCoverageResponse)
async def get_user_coverage(request: UserCoverageRequest, current_user: dict = Depends(get_current_user)):
    """Get coverage for user location"""
    # Mock coverage calculation
    coverage = Coverage(
        provider="Safaricom",
        signal_strength=-72,
        bandwidth=45.5,
        distance_to_tower=2300.0,
        technology=["4G"],
    )

    return UserCoverageResponse(coverage=coverage, sms_sent=bool(request.phone_number))
