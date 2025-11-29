import uuid
from datetime import datetime

from sqlalchemy import Boolean, Column, DateTime, Float, Integer, String, Text, ForeignKey, JSON
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import relationship

Base = declarative_base()


class User(Base):
    __tablename__ = "users"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    username = Column(String(50), nullable=False, unique=True)
    email = Column(String(255), nullable=False, unique=True)
    phone_number = Column(String(20), unique=True)
    password_hash = Column(String(255))
    role = Column(String(20), nullable=False, default="community")
    is_active = Column(Boolean, nullable=False, default=True)
    is_verified = Column(Boolean, nullable=False, default=False)
    oauth_provider = Column(String(20))
    oauth_id = Column(String(255))
    created_at = Column(DateTime, nullable=False, default=datetime.utcnow)
    updated_at = Column(DateTime, nullable=False, default=datetime.utcnow)


class Location(Base):
    __tablename__ = "locations"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    name = Column(String(255), nullable=False)
    latitude = Column(Float, nullable=False)
    longitude = Column(Float, nullable=False)
    population = Column(Integer, default=0)
    region = Column(String(100))
    country = Column(String(100), nullable=False, default="Kenya")
    elevation = Column(Float)
    terrain_type = Column(String(50))
    created_at = Column(DateTime, nullable=False, default=datetime.utcnow)
    updated_at = Column(DateTime, nullable=False, default=datetime.utcnow)


class NetworkProvider(Base):
    __tablename__ = "network_providers"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    name = Column(String(100), nullable=False)
    country = Column(String(100), nullable=False)
    network_types = Column(JSON)
    coverage_areas = Column(JSON)
    is_active = Column(Boolean, nullable=False, default=True)
    created_at = Column(DateTime, nullable=False, default=datetime.utcnow)


class ConnectivityData(Base):
    __tablename__ = "connectivity_data"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    location_id = Column(UUID(as_uuid=True), ForeignKey("locations.id", ondelete="CASCADE"), nullable=False)
    provider_id = Column(UUID(as_uuid=True), ForeignKey("network_providers.id", ondelete="SET NULL"))
    signal_strength = Column(String(50))
    network_type = Column(String(10))
    download_speed = Column(Float)
    upload_speed = Column(Float)
    latency = Column(Float)
    provider = Column(String(100))
    quality_score = Column(Float, nullable=False, default=0.0)
    timestamp = Column(DateTime, nullable=False, default=datetime.utcnow)
    weather_condition = Column(String(50))
    time_of_day = Column(String(20))
    user_reported = Column(Boolean, nullable=False, default=False)

    location = relationship("Location")
    network_provider = relationship("NetworkProvider")


class Alert(Base):
    __tablename__ = "alerts"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    location_id = Column(UUID(as_uuid=True), ForeignKey("locations.id", ondelete="CASCADE"), nullable=False)
    alert_type = Column(String(50), nullable=False)
    title = Column(String(255), nullable=False)
    message = Column(Text, nullable=False)
    severity = Column(String(20), nullable=False, default="medium")
    is_active = Column(Boolean, nullable=False, default=True)
    affected_providers = Column(JSON)
    estimated_resolution = Column(DateTime)
    created_at = Column(DateTime, nullable=False, default=datetime.utcnow)
    resolved_at = Column(DateTime)
    created_by = Column(UUID(as_uuid=True), ForeignKey("users.id", ondelete="SET NULL"))

    location = relationship("Location")
    creator = relationship("User")


class USSDReport(Base):
    __tablename__ = "ussd_reports"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    phone_number = Column(String(20))
    session_id = Column(String(100))
    issue_type = Column(String(100))
    location_id = Column(UUID(as_uuid=True), ForeignKey("locations.id", ondelete="SET NULL"))
    description = Column(Text)
    severity = Column(String(20), nullable=False, default="medium")
    status = Column(String(20), nullable=False, default="new")
    source = Column(String(20), nullable=False, default="ussd")
    reported_at = Column(DateTime, nullable=False, default=datetime.utcnow)
    resolved_at = Column(DateTime)
    metadata = Column(JSON)

    location = relationship("Location")


class SMSNotification(Base):
    __tablename__ = "sms_notifications"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    phone_number = Column(String(20), nullable=False)
    message = Column(Text, nullable=False)
    alert_id = Column(UUID(as_uuid=True), ForeignKey("alerts.id", ondelete="SET NULL"))
    status = Column(String(20), nullable=False, default="pending")
    provider_response = Column(JSON)
    sent_at = Column(DateTime)
    created_at = Column(DateTime, nullable=False, default=datetime.utcnow)
    retry_count = Column(Integer, nullable=False, default=0)

    alert = relationship("Alert")


class AIAnalysis(Base):
    __tablename__ = "ai_analysis"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    location_id = Column(UUID(as_uuid=True), ForeignKey("locations.id", ondelete="CASCADE"), nullable=False)
    analysis_type = Column(String(50), nullable=False)
    input_data = Column(JSON, nullable=False)
    analysis_result = Column(JSON, nullable=False)
    recommendations = Column(JSON)
    confidence_score = Column(Float)
    model_version = Column(String(50))
    processing_time_ms = Column(Integer)
    created_at = Column(DateTime, nullable=False, default=datetime.utcnow)

    location = relationship("Location")


class NetworkPrediction(Base):
    __tablename__ = "network_predictions"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    location_id = Column(UUID(as_uuid=True), ForeignKey("locations.id", ondelete="CASCADE"), nullable=False)
    provider_id = Column(UUID(as_uuid=True), ForeignKey("network_providers.id", ondelete="SET NULL"))
    prediction_type = Column(String(50), nullable=False)
    predicted_quality = Column(Float)
    predicted_outage_risk = Column(Float)
    best_time_slots = Column(JSON)
    weather_impact = Column(JSON)
    congestion_forecast = Column(JSON)
    valid_from = Column(DateTime, nullable=False)
    valid_until = Column(DateTime, nullable=False)
    accuracy_score = Column(Float)
    created_at = Column(DateTime, nullable=False, default=datetime.utcnow)

    location = relationship("Location")
    provider = relationship("NetworkProvider")
