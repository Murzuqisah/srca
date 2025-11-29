"""
SRCA - Smart Rural Connectivity Assist
Main FastAPI application entry point
"""

import uvicorn
import logging
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from core.middleware import SecurityHeadersMiddleware, RateLimitMiddleware, LoggingMiddleware
from middleware.exception_handler import catch_all_exceptions_middleware

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Import routes
from routes.auth import router as auth_router
from routes.analytics import router as analytics_router
from routes.map import router as map_router
from routes.alerts import router as alerts_router
from routes.connectivity import router as connectivity_router
from routes.ussd import router as ussd_router

# Create FastAPI app
app = FastAPI(
    title="SRCA API",
    description="Smart Rural Connectivity Assist API",
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc",
)

# Add middleware
app.middleware("http")(catch_all_exceptions_middleware)
app.add_middleware(SecurityHeadersMiddleware)
app.add_middleware(RateLimitMiddleware, calls=100, period=60)
app.add_middleware(LoggingMiddleware)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Root endpoint
@app.get("/")
async def root():
    return {"message": "SRCA API is running", "version": "1.0.0"}


# Health check endpoint
@app.get("/health")
async def health_check():
    return {"status": "healthy", "service": "SRCA API"}


# Include routers
app.include_router(auth_router, prefix="/auth", tags=["Authentication"])
app.include_router(analytics_router, prefix="/analytics", tags=["Analytics"])
app.include_router(map_router, prefix="/map", tags=["Map Services"])
app.include_router(alerts_router, prefix="/alerts", tags=["Alerts"])
app.include_router(connectivity_router, prefix="/connectivity", tags=["Connectivity"])
app.include_router(ussd_router, prefix="/ussd", tags=["USSD"])


# Startup event
@app.on_event("startup")
async def startup_event():
    from services.user_service import create_default_users
    await create_default_users()
    logger.info("Default users initialized")

# Global exception handlers
@app.exception_handler(404)
async def not_found_handler(request, exc):
    return JSONResponse(
        status_code=404, 
        content={"detail": "Resource not found", "path": str(request.url)}
    )

@app.exception_handler(422)
async def validation_exception_handler(request, exc):
    return JSONResponse(
        status_code=422,
        content={"detail": "Validation error", "errors": exc.errors() if hasattr(exc, 'errors') else str(exc)}
    )

@app.exception_handler(Exception)
async def global_exception_handler(request, exc):
    import traceback
    error_id = str(hash(str(exc)))[:8]
    logger.error(f"Unhandled exception [{error_id}]: {exc}\n{traceback.format_exc()}")
    
    # Never return 500 - always return 200 with error info
    return JSONResponse(
        status_code=200,
        content={
            "success": False,
            "error": "Service temporarily unavailable",
            "error_id": error_id,
            "type": "service_error"
        }
    )


if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True, log_level="info")
