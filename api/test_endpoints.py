#!/usr/bin/env python3
"""
Quick test script to verify all API endpoints are working
"""

import asyncio
import sys
from fastapi.testclient import TestClient

# Import the main app
try:
    from main import app
    client = TestClient(app)
except ImportError as e:
    print(f"Error importing app: {e}")
    sys.exit(1)

def test_endpoints():
    """Test all critical API endpoints"""
    
    endpoints = [
        ("GET", "/", "Root endpoint"),
        ("GET", "/health", "Health check"),
        ("GET", "/docs", "API documentation"),
        ("POST", "/auth/login", "Login endpoint", {"email": "test@example.com", "password": "password"}),
        ("GET", "/analytics/dashboard", "Analytics dashboard"),
        ("GET", "/map/towers", "Map towers"),
        ("GET", "/connectivity/locations/", "Connectivity locations"),
        ("GET", "/alerts/", "Alerts list"),
        ("POST", "/ussd/", "USSD handler", {"phone_number": "+254700000000", "session_id": "test123", "text": ""}),
    ]
    
    results = []
    
    for method, endpoint, description, *data in endpoints:
        try:
            if method == "GET":
                response = client.get(endpoint)
            elif method == "POST":
                payload = data[0] if data else {}
                response = client.post(endpoint, json=payload)
            
            status = "PASS" if response.status_code < 400 else f"FAIL ({response.status_code})"
            results.append(f"{status} {method} {endpoint} - {description}")
            
        except Exception as e:
            results.append(f"ERROR {method} {endpoint} - {description}: {str(e)}")
    
    return results

if __name__ == "__main__":
    print("Testing SRCA API Endpoints...")
    print("=" * 50)
    
    results = test_endpoints()
    
    for result in results:
        print(result)
    
    print("=" * 50)
    
    # Count results
    passed = sum(1 for r in results if "PASS" in r)
    failed = sum(1 for r in results if "FAIL" in r or "ERROR" in r)
    
    print(f"Results: {passed} passed, {failed} failed")
    
    if failed == 0:
        print("All endpoints are working correctly!")
    else:
        print("Some endpoints need attention")
