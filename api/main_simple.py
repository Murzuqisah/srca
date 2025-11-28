"""
Simple SRCA API for development
"""
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import uvicorn

app = FastAPI(title="SRCA API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def root():
    return {"message": "SRCA API is running", "version": "1.0.0"}

@app.get("/health")
async def health():
    return {"status": "healthy"}

@app.post("/auth/login")
async def login():
    return {"access_token": "demo_token", "token_type": "bearer"}

@app.get("/analytics/dashboard")
async def dashboard():
    return {
        "total_locations": 45,
        "total_data_points": 1250,
        "active_alerts": 3,
        "avg_signal_strength": 78,
        "top_providers": [
            {"provider": "Safaricom", "count": 25},
            {"provider": "Airtel", "count": 15}
        ],
        "recent_reports": [
            {"id": "1", "location": "Nairobi", "signal_strength": 85, "provider": "Safaricom", "timestamp": "2024-01-15T10:00:00Z"}
        ]
    }

@app.get("/map/towers")
async def towers():
    return {
        "towers": [
            {"id": "1", "name": "Tower 1", "latitude": -1.2921, "longitude": 36.8219, "provider": "Safaricom", "signal_strength": 85, "coverage_radius": 5, "technology": "4G", "bandwidth": 50}
        ]
    }

if __name__ == "__main__":
    uvicorn.run("main_simple:app", host="0.0.0.0", port=8000, reload=True)
