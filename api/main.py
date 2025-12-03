"""
SRCA - Smart Rural Connectivity Assist
Main FastAPI application entry point
"""

import uvicorn
import logging
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from fastapi.staticfiles import StaticFiles
import os
from core.middleware import SecurityHeadersMiddleware, RateLimitMiddleware, LoggingMiddleware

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
app.add_middleware(SecurityHeadersMiddleware)
app.add_middleware(RateLimitMiddleware, calls=100, period=60)
app.add_middleware(LoggingMiddleware)

# CORS middleware - Allow dynamic origins and common dev ports
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "http://localhost:3001",
        "http://127.0.0.1:3001",
        "http://localhost:8000",
        "http://127.0.0.1:8000",
    ],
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

@app.exception_handler(Exception)
async def global_exception_handler(request, exc):
    logger.error(f"Unhandled exception: {str(exc)}", exc_info=True)
    
    # Return user-friendly error message without exposing stack trace
    return JSONResponse(
        status_code=500,
        content={
            "detail": "An error occurred while processing your request",
            "error": "internal_server_error",
        }
    )

frontend_build_path = os.path.join(os.path.dirname(__file__), "..", "web", ".next", "static")
if os.path.exists(frontend_build_path):
    app.mount("/static", StaticFiles(directory=frontend_build_path), name="static")

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True, log_level="info")
