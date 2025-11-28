def test_health_check(client):
    """Test API health check"""
    response = client.get("/health")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "healthy"
    assert data["environment"] == "test"


def test_full_workflow(client):
    """Test complete workflow: login -> create location -> add data -> create alert"""
    # 1. Login
    login_response = client.post(
        "/auth/login", data={"username": "testuser", "password": "testpass"}
    )
    assert login_response.status_code == 200
    login_response.json()["access_token"]

    # 2. Create location
    location_data = {
        "name": "Integration Test Village",
        "latitude": -1.2921,
        "longitude": 36.8219,
        "population": 1500,
    }
    location_response = client.post("/connectivity/locations/", json=location_data)
    assert location_response.status_code == 200
    location_id = location_response.json()["id"]

    # 3. Add connectivity data
    connectivity_data = {
        "location_id": location_id,
        "signal_strength": "excellent",
        "network_type": "4G",
        "download_speed": 50.0,
        "provider": "Safaricom",
    }
    data_response = client.post("/connectivity/data/", json=connectivity_data)
    assert data_response.status_code == 200

    # 4. Create alert
    alert_data = {
        "location_id": location_id,
        "alert_type": "maintenance",
        "message": "Scheduled maintenance",
        "severity": "low",
    }
    alert_response = client.post("/alerts/", json=alert_data)
    assert alert_response.status_code == 200

    # 5. Check dashboard stats
    dashboard_response = client.get("/analytics/dashboard/")
    assert dashboard_response.status_code == 200
    stats = dashboard_response.json()
    assert stats["totalLocations"] >= 1
