def test_create_location(client):
    """Test creating a new location"""
    location_data = {
        "name": "Test Village",
        "latitude": -1.2921,
        "longitude": 36.8219,
        "population": 1000,
    }
    response = client.post("/connectivity/locations/", json=location_data)
    assert response.status_code == 200
    data = response.json()
    assert data["name"] == "Test Village"
    assert "id" in data


def test_get_locations(client):
    """Test getting all locations"""
    response = client.get("/connectivity/locations/")
    assert response.status_code == 200
    data = response.json()
    assert isinstance(data, list)
    assert len(data) > 0


def test_add_connectivity_data(client):
    """Test adding connectivity data"""
    connectivity_data = {
        "location_id": "test-location-id",
        "signal_strength": "good",
        "network_type": "4G",
        "download_speed": 25.5,
        "provider": "Safaricom",
    }
    response = client.post("/connectivity/data/", json=connectivity_data)
    assert response.status_code == 200
    data = response.json()
    assert data["signal_strength"] == "good"
    assert data["network_type"] == "4G"
