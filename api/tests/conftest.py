import os

import pytest
from fastapi.testclient import TestClient

# Set test environment
os.environ["SECRET_KEY"] = "test-secret-key"
os.environ["MONGODB_URL"] = "sqlite:///:memory:"
os.environ["GEMINI_API_KEY"] = "test-key"


@pytest.fixture
def test_db():
    """Provide test database"""
    from tests.test_database import TestDatabase

    db = TestDatabase()
    db.connect()
    db.setup_tables()
    yield db
    db.close()


@pytest.fixture
def client():
    """Provide test client"""
    from tests.test_main import app

    return TestClient(app)


@pytest.fixture
def auth_headers(client, test_db):
    """Provide authentication headers"""
    # Create test user
    cursor = test_db.connection.cursor()
    cursor.execute(
        "INSERT INTO users (username, email, password_hash) VALUES (?, ?, ?)",
        ("testuser", "test@example.com", "hashed_password"),
    )
    test_db.connection.commit()

    # Mock token for testing
    return {"Authorization": "Bearer test-token"}
