import uuid
from datetime import datetime

from sqlalchemy import Boolean, Column, DateTime, Float, Integer, String, Text
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.ext.declarative import declarative_base

Base = declarative_base()


class Location(Base):
    __tablename__ = "locations"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    name = Column(String(255), nullable=False)
    latitude = Column(Float, nullable=False)
    longitude = Column(Float, nullable=False)
    population = Column(Integer, default=0)
    created_at = Column(DateTime, default=datetime.utcnow)


class ConnectivityData(Base):
    __tablename__ = "connectivity_data"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    location_id = Column(UUID(as_uuid=True), nullable=False)
    signal_strength = Column(String(50))
    network_type = Column(String(10))
    download_speed = Column(Float)
    upload_speed = Column(Float)
    latency = Column(Float)
    provider = Column(String(100))
    timestamp = Column(DateTime, default=datetime.utcnow)
    quality_score = Column(Float, default=0.0)


class Alert(Base):
    __tablename__ = "alerts"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    location_id = Column(UUID(as_uuid=True), nullable=False)
    alert_type = Column(String(50))
    message = Column(Text)
    severity = Column(String(20), default="medium")
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    resolved_at = Column(DateTime, nullable=True)


class USSDReport(Base):
    __tablename__ = "ussd_reports"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    phone_number = Column(String(20))
    issue_type = Column(String(100))
    session_id = Column(String(100))
    reported_at = Column(DateTime, default=datetime.utcnow)
    source = Column(String(20), default="ussd")
    status = Column(String(20), default="new")
