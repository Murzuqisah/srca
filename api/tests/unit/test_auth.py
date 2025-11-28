def test_login_success(client):
    """Test successful login"""
    response = client.post(
        "/auth/login", data={"username": "testuser", "password": "testpass"}
    )
    assert response.status_code == 200
    data = response.json()
    assert "access_token" in data
    assert data["token_type"] == "bearer"


def test_login_invalid_credentials(client):
    """Test login with invalid credentials"""
    response = client.post(
        "/auth/login", data={"username": "invalid", "password": "wrong"}
    )
    assert response.status_code == 401


def test_get_current_user(client):
    """Test get current user endpoint"""
    response = client.get("/auth/me")
    assert response.status_code == 200
    data = response.json()
    assert data["username"] == "testuser"
    assert data["email"] == "test@example.com"
