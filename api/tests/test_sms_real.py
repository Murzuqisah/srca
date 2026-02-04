#!/usr/bin/env python3
"""
Test SMS with real phone number
"""
import asyncio

from dotenv import load_dotenv
import pytest
from services.sms_service import sms_service

load_dotenv()


@pytest.mark.asyncio
async def test_real_sms():
    """Test SMS with real phone number"""

    phone_number = "<your-phone-number>"

    print(f"📱 Testing SMS to {phone_number}")
    print("=" * 40)

    # Test 1: Coverage alert
    print("\n1. Testing coverage alert SMS...")
    coverage_data = {
        "provider": "Safaricom",
        "signal_strength": -75,
        "bandwidth": 25.5,
        "distance_to_tower": 2.3,
    }

    result = await sms_service.send_coverage_alert(phone_number, coverage_data)
    print(f"Result: {result}")

    # Test 2: Custom message
    print("\n2. Testing custom SMS...")
    message = "SRCA Test: Your network coverage check is complete. Safaricom 4G available with Good signal quality. Best times: 6-9AM, 10PM-12AM."

    result2 = await sms_service.send_sms([phone_number], message)
    print(f"Result: {result2}")

    print("\n" + "=" * 40)
    print("📱 SMS tests completed!")


if __name__ == "__main__":
    asyncio.run(test_real_sms())
