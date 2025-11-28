from contextlib import asynccontextmanager

from core.config import settings
from fastapi import Depends, FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

# Import existing routes
from routes import alerts, analytics, auth, connectivity
from services.database import get_database, init_db

# Conditional imports for modular components
try:
    from modules.ai.predictor import predictor
except ImportError:
    predictor = None

try:
    from modules.communication.ussd_handler import ussd_handler
except ImportError:
    ussd_handler = None

try:
    from modules.connectivity.engine import connectivity_engine
except ImportError:
    connectivity_engine = None

try:
    from services.cache_service import cache_service
except ImportError:
    cache_service = None


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup
    await init_db()
    yield
    # Shutdown
    pass


app = FastAPI(
    title="Smart Rural Connectivity Assist API",
    description="Modular AI-powered connectivity mapping and optimization system",
    version="2.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include existing routes
app.include_router(auth.router, prefix="/auth", tags=["Authentication"])
app.include_router(connectivity.router, prefix="/connectivity", tags=["Connectivity"])
app.include_router(alerts.router, prefix="/alerts", tags=["Alerts"])
app.include_router(analytics.router, prefix="/analytics", tags=["Analytics"])

# Include map routes
try:
    from routes.map import router as map_router

    app.include_router(map_router, prefix="/map", tags=["Map"])
except ImportError:
    pass


# New modular endpoints
@app.post("/ussd/")
async def handle_ussd(phone_number: str, session_id: str, text: str):
    """Handle USSD connectivity reporting"""
    if ussd_handler is None:
        raise HTTPException(status_code=503, detail="USSD service unavailable")
    response = await ussd_handler.handle_ussd_request(phone_number, session_id, text)
    return response


@app.post("/connectivity/analyze-advanced/")
async def advanced_connectivity_analysis(location_id: str, db=Depends(get_database)):
    """Advanced AI-powered connectivity analysis"""
    if predictor is None:
        raise HTTPException(status_code=503, detail="AI predictor service unavailable")

    # Get location data
    location = await db.locations.find_one({"_id": location_id})
    if not location:
        raise HTTPException(status_code=404, detail="Location not found")

    # Get historical data
    historical_data = []
    async for item in db.connectivity_data.find({"location_id": location_id}).limit(
        100
    ):
        historical_data.append(item)

    # Run AI prediction
    prediction = await predictor.predict_connectivity_quality(location, historical_data)

    # Check cache first if available
    cache_key = f"analysis:{location_id}"
    cached_result = None
    if cache_service:
        cached_result = await cache_service.get(cache_key)

    if not cached_result:
        # Generate outage risk assessment
        outage_risk = await predictor.predict_outage_risk(location_id, historical_data)

        # Generate SMS recommendation
        sms_recommendation = await predictor.generate_sms_recommendations(
            location.get("name", "Unknown"),
            {"recent_quality": prediction.get("predicted_quality", 70)},
        )

        result = {
            "location": location,
            "prediction": prediction,
            "outage_risk": outage_risk,
            "sms_recommendation": sms_recommendation,
            "analysis_type": "advanced_ai",
        }

        # Cache result for 15 minutes if cache service available
        if cache_service:
            await cache_service.set(cache_key, result, 900)
    else:
        result = cached_result

    return result


@app.post("/connectivity/process-report/")
async def process_connectivity_report(report_data: dict, db=Depends(get_database)):
    """Process connectivity report through the engine"""

    # Process through connectivity engine
    processed_report = await connectivity_engine.process_connectivity_report(
        report_data
    )

    # Store in database
    report_dict = {
        "location_id": processed_report.location_id,
        "signal_strength": processed_report.signal_strength,
        "network_type": processed_report.network_type,
        "download_speed": processed_report.download_speed,
        "upload_speed": processed_report.upload_speed,
        "latency": processed_report.latency,
        "provider": processed_report.provider,
        "quality_score": processed_report.quality_score,
        "timestamp": processed_report.timestamp,
        "processed_by": "connectivity_engine",
    }

    result = await db.connectivity_data.insert_one(report_dict)

    # Check for outages
    recent_reports = []
    async for item in db.connectivity_data.find(
        {"location_id": processed_report.location_id}
    ).limit(10):
        recent_reports.append(item)

    # Convert to ConnectivityReport objects for analysis
    report_objects = []
    for item in recent_reports:
        from modules.connectivity.engine import ConnectivityReport

        report_obj = ConnectivityReport(
            location_id=item["location_id"],
            signal_strength=item["signal_strength"],
            network_type=item["network_type"],
            download_speed=item["download_speed"],
            upload_speed=item["upload_speed"],
            latency=item["latency"],
            provider=item["provider"],
            timestamp=item["timestamp"],
            quality_score=item["quality_score"],
        )
        report_objects.append(report_obj)

    outages = await connectivity_engine.detect_outages(report_objects)

    return {
        "report_id": str(result.inserted_id),
        "processed_report": report_dict,
        "detected_outages": outages,
        "quality_assessment": {
            "score": processed_report.quality_score,
            "classification": processed_report.signal_strength,
        },
    }


@app.get("/connectivity/heatmap-advanced/")
async def get_advanced_heatmap(db=Depends(get_database)):
    """Generate advanced heatmap with AI insights"""

    cache_key = "heatmap:advanced"
    cached_heatmap = await cache_service.get(cache_key)

    if not cached_heatmap:
        # Get all recent connectivity data
        all_reports = []
        async for item in db.connectivity_data.find().limit(1000):
            from modules.connectivity.engine import ConnectivityReport

            report = ConnectivityReport(
                location_id=item["location_id"],
                signal_strength=item["signal_strength"],
                network_type=item["network_type"],
                download_speed=item["download_speed"],
                upload_speed=item["upload_speed"],
                latency=item["latency"],
                provider=item["provider"],
                timestamp=item["timestamp"],
                quality_score=item.get("quality_score", 0),
            )
            all_reports.append(report)

        # Generate heatmap data
        heatmap_data = await connectivity_engine.generate_heatmap_data(all_reports)

        # Enhance with location coordinates
        enhanced_heatmap = []
        for point in heatmap_data:
            # Get location details (in production, this would be more efficient)
            location = await db.locations.find_one({"_id": point.get("location_id")})
            if location:
                point["lat"] = location.get("latitude", 0)
                point["lng"] = location.get("longitude", 0)
                point["location_name"] = location.get("name", "Unknown")
                enhanced_heatmap.append(point)

        result = {
            "heatmap_points": enhanced_heatmap,
            "total_points": len(enhanced_heatmap),
            "generated_at": "now",
            "type": "advanced_ai_heatmap",
        }

        # Cache for 10 minutes
        await cache_service.set(cache_key, result, 600)
    else:
        result = cached_heatmap

    return result


@app.get("/ai/network-optimization/")
async def get_network_optimization(area_filter: str = None, db=Depends(get_database)):
    """Get AI-powered network optimization recommendations"""

    # Get area data
    query = {}
    if area_filter:
        query["location_name"] = {"$regex": area_filter, "$options": "i"}

    area_data = []
    async for item in db.connectivity_data.find(query).limit(200):
        area_data.append(item)

    if not area_data:
        raise HTTPException(status_code=404, detail="No data found for analysis")

    # Generate optimization recommendations
    optimization = await predictor.optimize_network_recommendations(area_data)

    return {
        "area_filter": area_filter,
        "data_points_analyzed": len(area_data),
        "optimization": optimization,
        "generated_at": "now",
    }


@app.get("/")
async def root():
    return {
        "message": "Smart Rural Connectivity Assist API - Modular Version",
        "version": "2.0.0",
        "modules": [
            "connectivity_engine",
            "ai_predictor",
            "ussd_handler",
            "cache_service",
        ],
        "endpoints": {
            "ussd": "/ussd/",
            "advanced_analysis": "/connectivity/analyze-advanced/",
            "process_report": "/connectivity/process-report/",
            "advanced_heatmap": "/connectivity/heatmap-advanced/",
            "optimization": "/ai/network-optimization/",
        },
    }


@app.get("/health")
async def health_check():
    """Comprehensive health check"""
    health_status = {
        "api": "healthy",
        "database": "unknown",
        "cache": "unknown",
        "ai_service": "unknown",
    }

    # Check database
    try:
        db = await get_database()
        await db.command("ping")
        health_status["database"] = "healthy"
    except Exception:
        health_status["database"] = "unhealthy"

    # Check cache
    try:
        await cache_service.set("health_check", "ok", 10)
        cached = await cache_service.get("health_check")
        health_status["cache"] = "healthy" if cached == "ok" else "unhealthy"
    except Exception:
        health_status["cache"] = "unhealthy"

    # Check AI service
    try:
        test_prediction = await predictor.generate_sms_recommendations(
            "test", {"quality": 50}
        )
        health_status["ai_service"] = "healthy" if test_prediction else "unhealthy"
    except Exception:
        health_status["ai_service"] = "unhealthy"

    return health_status


if __name__ == "__main__":
    import uvicorn

    uvicorn.run(app, host="0.0.0.0", port=8000)
