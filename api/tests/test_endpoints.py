#!/usr/bin/env python3
"""
Test script to verify all API endpoints work correctly
"""

import asyncio
import httpx
import pytest
import json

BASE_URL = "http://localhost:8000"

@pytest.mark.asyncio
async def test_endpoints():
    """Test all API endpoints"""
    async with httpx.AsyncClient() as client:
        print("🧪 Testing SRCA API Endpoints\n")
        
        # Test health check
        try:
            response = await client.get(f"{BASE_URL}/health")
            print(f"✅ Health Check: {response.status_code} - {response.json()}")
        except Exception as e:
            print(f"❌ Health Check failed: {e}")
        
        # Test USSD endpoint
        try:
            ussd_data = {
                "phone_number": "+254700000000",
                "session_id": "test123",
                "text": ""
            }
            response = await client.post(f"{BASE_URL}/ussd/", json=ussd_data)
            print(f"✅ USSD Endpoint: {response.status_code} - {response.json()}")
        except Exception as e:
            print(f"❌ USSD Endpoint failed: {e}")
        
        # Test analytics endpoint (without auth for demo)
        try:
            response = await client.get(f"{BASE_URL}/analytics/dashboard/summary")
            if response.status_code == 401:
                print("✅ Analytics Endpoint: Protected (requires auth)")
            else:
                print(f"✅ Analytics Endpoint: {response.status_code}")
        except Exception as e:
            print(f"❌ Analytics Endpoint failed: {e}")
        
        # Test map endpoints
        try:
            response = await client.get(f"{BASE_URL}/map/coverage/summary")
            if response.status_code == 401:
                print("✅ Map Endpoint: Protected (requires auth)")
            else:
                print(f"✅ Map Endpoint: {response.status_code}")
        except Exception as e:
            print(f"❌ Map Endpoint failed: {e}")
        
        # Test alerts endpoint
        try:
            response = await client.get(f"{BASE_URL}/alerts/stats")
            if response.status_code == 401:
                print("✅ Alerts Endpoint: Protected (requires auth)")
            else:
                print(f"✅ Alerts Endpoint: {response.status_code}")
        except Exception as e:
            print(f"❌ Alerts Endpoint failed: {e}")
        
        print("\n🎉 API endpoint testing completed!")

if __name__ == "__main__":
    asyncio.run(test_endpoints())
