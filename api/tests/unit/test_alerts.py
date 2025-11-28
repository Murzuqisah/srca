def test_create_alert(client):
    """Test creating a new alert"""
    alert_data = {
        "location_id": "test-location-id",
        "alert_type": "outage",
        "message": "Network outage detected",
        "severity": "high",
    }
    response = client.post("/alerts/", json=alert_data)
    assert response.status_code == 200
    data = response.json()
    assert data["alert_type"] == "outage"
    assert data["message"] == "Network outage detected"
    assert "id" in data


def test_get_alerts(client):
    """Test getting all alerts"""
    response = client.get("/alerts/")
    assert response.status_code == 200
    data = response.json()
    assert isinstance(data, list)
    assert len(data) > 0


def test_alert_structure(client):
    """Test alert response structure"""
    response = client.get("/alerts/")
    data = response.json()

    if len(data) > 0:
        alert = data[0]
        expected_keys = ["id", "type", "message", "status", "severity"]
        for key in expected_keys:
            assert key in alert
