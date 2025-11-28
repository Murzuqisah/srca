def test_dashboard_stats(client):
    """Test dashboard statistics endpoint"""
    response = client.get("/analytics/dashboard/")
    assert response.status_code == 200
    data = response.json()
    assert "totalLocations" in data
    assert "activeAlerts" in data
    assert "avgSignalQuality" in data
    assert "recentReports" in data
    assert isinstance(data["totalLocations"], int)
    assert isinstance(data["avgSignalQuality"], int)


def test_dashboard_stats_structure(client):
    """Test dashboard stats return correct structure"""
    response = client.get("/analytics/dashboard/")
    data = response.json()

    expected_keys = [
        "totalLocations",
        "activeAlerts",
        "avgSignalQuality",
        "recentReports",
    ]
    for key in expected_keys:
        assert key in data
