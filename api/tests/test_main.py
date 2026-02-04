from fastapi import FastAPI, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="SRCA Test API", version="1.0.0")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
async def health_check():
    return {"status": "healthy", "environment": "test"}


@app.post("/auth/login")
async def login(username: str = Form(), password: str = Form()):
    if username == "testuser" and password == "testpass":
        return {"access_token": "test-token", "token_type": "bearer"}
    raise HTTPException(status_code=401, detail="Invalid credentials")


@app.get("/auth/me")
async def get_current_user():
    return {"username": "testuser", "email": "test@example.com"}


@app.post("/connectivity/locations/")
async def create_location(location: dict):
    return {"id": "test-location-id", **location}


@app.get("/connectivity/locations/")
async def get_locations():
    return [
        {
            "id": "1",
            "name": "Test Village",
            "latitude": -1.2921,
            "longitude": 36.8219,
            "population": 1000,
        }
    ]


@app.post("/connectivity/data/")
async def add_connectivity_data(data: dict):
    return {"id": "test-data-id", **data}


@app.get("/analytics/dashboard/")
async def get_dashboard_stats():
    return {
        "totalLocations": 5,
        "activeAlerts": 2,
        "avgSignalQuality": 78,
        "recentReports": 12,
    }


@app.post("/alerts/")
async def create_alert(alert: dict):
    return {"id": "test-alert-id", **alert}


@app.get("/alerts/")
async def get_alerts():
    return [
        {
            "id": "1",
            "type": "outage",
            "message": "Test alert",
            "status": "active",
            "severity": "high",
        }
    ]


if __name__ == "__main__":
    import uvicorn

    uvicorn.run(app, host="0.0.0.0", port=8001)
