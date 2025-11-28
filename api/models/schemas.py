from datetime import datetime
from enum import Enum
from typing import List, Optional

from pydantic import BaseModel, Field


class SignalStrength(str, Enum):
    POOR = "poor"
    FAIR = "fair"
    GOOD = "good"
    EXCELLENT = "excellent"


class AlertType(str, Enum):
    OUTAGE = "outage"
    DEGRADED = "degraded"
    MAINTENANCE = "maintenance"


class NetworkType(str, Enum):
    TWO_G = "2G"
    THREE_G = "3G"
    FOUR_G = "4G"
    FIVE_G = "5G"


# Location Models
class LocationBase(BaseModel):
    name: str = Field(..., min_length=1, max_length=200)
    latitude: float = Field(..., ge=-90, le=90)
    longitude: float = Field(..., ge=-180, le=180)
    population: int = Field(default=0, ge=0)


class LocationCreate(LocationBase):
    pass


class Location(LocationBase):
    id: str = Field(alias="_id")
    created_at: datetime

    class Config:
        populate_by_name = True


# Connectivity Models
class ConnectivityDataBase(BaseModel):
    location_id: str
    signal_strength: SignalStrength
    network_type: NetworkType
    download_speed: float = Field(..., ge=0)
    upload_speed: float = Field(..., ge=0)
    latency: float = Field(..., ge=0)
    provider: str


class ConnectivityDataCreate(ConnectivityDataBase):
    pass


class ConnectivityData(ConnectivityDataBase):
    id: str = Field(alias="_id")
    timestamp: datetime

    class Config:
        populate_by_name = True


# Alert Models
class AlertBase(BaseModel):
    location_id: str
    alert_type: AlertType
    message: str = Field(..., min_length=1, max_length=500)


class AlertCreate(AlertBase):
    pass


class Alert(AlertBase):
    id: str = Field(alias="_id")
    is_active: bool = True
    created_at: datetime
    resolved_at: Optional[datetime] = None

    class Config:
        populate_by_name = True


# SMS Models
class SMSAlert(BaseModel):
    location_id: str
    alert_type: AlertType
    phone_numbers: List[str] = Field(..., min_items=1)


# Analytics Models
class ConnectivityAnalysis(BaseModel):
    location_id: str
    analysis: str
    recommendations: List[str]
    quality_score: float = Field(..., ge=0, le=100)
    generated_at: datetime


# User Models
class UserBase(BaseModel):
    username: str = Field(..., min_length=3, max_length=50)
    email: str
    phone_number: Optional[str] = None


class UserCreate(UserBase):
    password: str = Field(..., min_length=8)


class User(UserBase):
    id: str = Field(alias="_id")
    is_active: bool = True
    created_at: datetime

    class Config:
        populate_by_name = True


class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"


class OAuthLogin(BaseModel):
    token: str
    provider: str = Field(..., pattern="^(google|github|facebook|twitter)$")


class PhoneLogin(BaseModel):
    phone_number: str = Field(..., pattern=r"^\+[1-9]\d{1,14}$")


class PhoneOTPVerify(BaseModel):
    phone_number: str
    otp: str = Field(..., min_length=6, max_length=6)
