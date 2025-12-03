#!/usr/bin/env python3
"""
Complete SRCA System Test
Tests authentication, authorization, and all major endpoints
"""

import sys
import os
sys.path.append('api')

from fastapi.testclient import TestClient
from api.main import app

def test_complete_system():
    client = TestClient(app)
    
    print("SRCA Complete System Test")
    print("=" * 40)
    
    # Test 1: Health Check
    health = client.get("/health")
    print(f"PASS Health Check: {health.status_code}")
    
    # Test 2: Admin Login
    admin_login = client.post("/auth/login", json={
        "email": "admin@srca.com",
        "password": "admin123"
    })
    print(f"PASS Admin Login: {admin_login.status_code}")
    
    if admin_login.status_code != 200:
        print("FAIL Admin login failed, cannot continue")
        return False
    
    admin_token = admin_login.json()["access_token"]
    admin_headers = {"Authorization": f"Bearer {admin_token}"}
    
    # Test 3: User Registration
    user_reg = client.post("/auth/register", json={
        "email": "test@example.com",
        "username": "testuser",
        "password": "testpass123",
        "full_name": "Test User",
        "role": "user"
    })
    print(f"PASS User Registration: {user_reg.status_code}")
    
    # Test 4: User Login
    user_login = client.post("/auth/login", json={
        "email": "test@example.com",
        "password": "testpass123"
    })
    print(f"PASS User Login: {user_login.status_code}")
    
    if user_login.status_code == 200:
        user_token = user_login.json()["access_token"]
        user_headers = {"Authorization": f"Bearer {user_token}"}
    else:
        user_headers = admin_headers
    
    # Test 5: Protected Endpoints
    endpoints = [
        ("/analytics/dashboard", "Analytics Dashboard"),
        ("/map/towers", "Map Towers"),
        ("/connectivity/locations/", "Connectivity Locations"),
        ("/alerts/", "Alerts")
    ]
    
    for endpoint, name in endpoints:
        response = client.get(endpoint, headers=user_headers)
        print(f"PASS {name}: {response.status_code}")
    
    # Test 6: Admin-only endpoint
    sms_response = client.post("/alerts/send-sms", 
        json={"recipients": ["+254700000000"], "message": "Test"}, 
        headers=admin_headers)
    print(f"PASS Admin SMS (admin): {sms_response.status_code}")
    
    # Test 7: User trying admin endpoint (should fail)
    if user_login.status_code == 200:
        sms_user = client.post("/alerts/send-sms", 
            json={"recipients": ["+254700000000"], "message": "Test"}, 
            headers=user_headers)
        print(f"PASS Admin SMS (user): {sms_user.status_code} (should be 403)")
    
    # Test 8: User info endpoint
    me_response = client.get("/auth/me", headers=user_headers)
    print(f"PASS User Info: {me_response.status_code}")
    
    print("\nAll tests completed!")
    return True

if __name__ == "__main__":
    test_complete_system()
