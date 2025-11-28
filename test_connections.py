#!/usr/bin/env python3
"""
Test script to verify all system connections are working
"""

import asyncio
import json
from datetime import datetime

import aiohttp

API_BASE = "http://localhost:8000"
WEB_BASE = "http://localhost:3000"


async def test_api_endpoints():
    """Test all API endpoints"""
    print("🔧 Testing API endpoints...")

    async with aiohttp.ClientSession() as session:
        endpoints = [
            ("/", "Root endpoint"),
            ("/health", "Health check"),
            ("/analytics/dashboard/", "Dashboard analytics"),
            ("/analytics/heatmap/", "Heatmap data"),
            ("/connectivity/locations/", "Locations list"),
            ("/alerts/", "Alerts list"),
        ]

        for endpoint, description in endpoints:
            try:
                async with session.get(f"{API_BASE}{endpoint}") as response:
                    if response.status == 200:
                        print(f"✅ {description}: OK")
                    else:
                        print(f"❌ {description}: HTTP {response.status}")
            except Exception as e:
                print(f"❌ {description}: {str(e)}")


async def test_ussd_functionality():
    """Test USSD functionality"""
    print("\n📱 Testing USSD functionality...")

    async with aiohttp.ClientSession() as session:
        # Test USSD menu
        ussd_data = {
            "phone_number": "+254700000000",
            "session_id": "test_session_123",
            "text": "",
        }

        try:
            async with session.post(f"{API_BASE}/ussd/", json=ussd_data) as response:
                if response.status == 200:
                    result = await response.json()
                    print(f"✅ USSD Menu: {result.get('response', 'OK')}")
                else:
                    print(f"❌ USSD Menu: HTTP {response.status}")
        except Exception as e:
            print(f"❌ USSD Menu: {str(e)}")


async def test_ai_functionality():
    """Test AI prediction functionality"""
    print("\n🤖 Testing AI functionality...")

    async with aiohttp.ClientSession() as session:
        try:
            async with session.get(f"{API_BASE}/analytics/predictions/") as response:
                if response.status == 200:
                    print("✅ AI Predictions: OK")
                else:
                    print(f"❌ AI Predictions: HTTP {response.status}")
        except Exception as e:
            print(f"❌ AI Predictions: {str(e)}")


async def test_database_operations():
    """Test database operations"""
    print("\n🗄️  Testing database operations...")

    async with aiohttp.ClientSession() as session:
        # Test creating a location
        location_data = {
            "name": "Test Location",
            "latitude": -1.2921,
            "longitude": 36.8219,
            "population": 1000,
        }

        try:
            async with session.post(
                f"{API_BASE}/connectivity/locations/", json=location_data
            ) as response:
                if response.status == 200:
                    result = await response.json()
                    location_id = result.get("id")
                    print(f"✅ Create Location: OK (ID: {location_id})")

                    # Test adding connectivity data
                    connectivity_data = {
                        "location_id": location_id,
                        "signal_strength": "good",
                        "network_type": "4G",
                        "download_speed": 25.5,
                        "upload_speed": 10.2,
                        "latency": 45.0,
                        "provider": "Safaricom",
                    }

                    async with session.post(
                        f"{API_BASE}/connectivity/data/", json=connectivity_data
                    ) as conn_response:
                        if conn_response.status == 200:
                            print("✅ Add Connectivity Data: OK")
                        else:
                            print(
                                f"❌ Add Connectivity Data: HTTP {conn_response.status}"
                            )

                else:
                    print(f"❌ Create Location: HTTP {response.status}")
        except Exception as e:
            print(f"❌ Database Operations: {str(e)}")


async def test_frontend_availability():
    """Test if frontend is accessible"""
    print("\n🌐 Testing frontend availability...")

    async with aiohttp.ClientSession() as session:
        try:
            async with session.get(WEB_BASE) as response:
                if response.status == 200:
                    print("✅ Frontend: Accessible")
                else:
                    print(f"❌ Frontend: HTTP {response.status}")
        except Exception as e:
            print(f"❌ Frontend: {str(e)}")


def test_system_integration():
    """Test complete system integration"""
    print("🧪 SRCA System Integration Test")
    print("=" * 50)
    print(f"Timestamp: {datetime.now()}")
    print(f"API Base: {API_BASE}")
    print(f"Web Base: {WEB_BASE}")
    print()

    # Run all tests
    # Create and set a fresh event loop for this test so it doesn't depend on
    # an externally provided global loop (some environments don't set one).
    loop = asyncio.new_event_loop()
    asyncio.set_event_loop(loop)

    try:
        loop.run_until_complete(test_api_endpoints())
        loop.run_until_complete(test_ussd_functionality())
        loop.run_until_complete(test_ai_functionality())
        loop.run_until_complete(test_database_operations())
        loop.run_until_complete(test_frontend_availability())

        print("\n🎉 Integration test completed!")
        print("\nNext steps:")
        print("1. Open http://localhost:3000 to access the web interface")
        print("2. Open http://localhost:8000/docs for API documentation")
        print("3. Test USSD by calling the /ussd/ endpoint")
        print("4. Check analytics at /analytics/dashboard/")

    except Exception as e:
        print(f"\n❌ Integration test failed: {str(e)}")
    finally:
        try:
            loop.run_until_complete(asyncio.sleep(0))
        finally:
            try:
                loop.close()
            except Exception:
                pass
            asyncio.set_event_loop(None)


if __name__ == "__main__":
    test_system_integration()
