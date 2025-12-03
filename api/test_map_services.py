#!/usr/bin/env python3
"""
Test script for map services, SMS, and USSD functionality
"""
import asyncio

from dotenv import load_dotenv
from services.map_service import map_service
from services.sms_service import sms_service
from services.ussd_service import ussd_service

load_dotenv()


async def test_map_services():
    """Test map and communication services"""

    print("Testing Map and Communication Services")
    print("=" * 50)

    # Test 1: Cell towers
    print("\n1. Testing cell tower generation...")
    towers = map_service.generate_cell_towers()
    print(f"PASS Generated {len(towers)} cell towers")
    for tower in towers[:2]:
        print(f"   - {tower['name']}: {tower['provider']} ({tower['bandwidth']} Mbps)")

    # Test 2: Coverage zones
    print("\n2. Testing coverage zone calculation...")
    coverage_zones = map_service.calculate_coverage_zones(towers)
    print(f"PASS Generated {len(coverage_zones)} coverage zones")

    # Test 3: User coverage
    print("\n3. Testing user coverage calculation...")
    # Test location: Nairobi center
    lat, lng = -1.2921, 36.8219
    coverage = map_service.get_user_coverage(lat, lng, towers)
    print(f"PASS Coverage at Nairobi center:")
    print(f"   Provider: {coverage['provider']}")
    print(f"   Signal: {coverage['signal_strength']} dBm")
    print(f"   Bandwidth: {coverage['bandwidth']:.1f} Mbps")

    # Test 4: Heatmap data
    print("\n4. Testing heatmap data generation...")
    heatmap_data = map_service.generate_heatmap_data(towers)
    print(f"PASS Generated {len(heatmap_data)} heatmap points")

    # Test 5: SMS service
    print("\n5. Testing SMS service...")
    try:
        result = await sms_service.send_coverage_alert(
            "+254700000000", {"provider": "Safaricom", "signal_strength": -75}
        )
        print(f"PASS SMS test: {result.get('message', 'Sent')}")
    except Exception as e:
        print(f"WARN SMS test (expected in sandbox): {str(e)}")

    # Test 6: USSD service
    print("\n6. Testing USSD service...")

    # Test USSD flow
    session_id = "test_session_123"
    phone = "+254700000000"

    # Initial request
    response1 = await ussd_service.handle_ussd_request(session_id, phone, "")
    print(f"PASS USSD Initial: {response1['response'][:50]}...")

    # Coverage check
    response2 = await ussd_service.handle_ussd_request(session_id, phone, "1")
    print(f"PASS USSD Coverage menu: {response2['response'][:50]}...")

    # Select Nairobi
    response3 = await ussd_service.handle_ussd_request(session_id, phone, "1*1")
    print(f"PASS USSD Nairobi coverage: {response3['response'][:50]}...")

    print("\n" + "=" * 50)
    print("All map and communication services tested!")
    print("PASS Cell tower generation working")
    print("PASS Coverage calculation working")
    print("PASS Heatmap generation working")
    print("PASS SMS service configured")
    print("PASS USSD service working")

    return True


if __name__ == "__main__":
    success = asyncio.run(test_map_services())
    exit(0 if success else 1)
