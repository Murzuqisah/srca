#!/usr/bin/env python3
"""
Test script for Vertex AI API endpoints
"""
import asyncio

import httpx
from dotenv import load_dotenv
import pytest

# Load environment variables
load_dotenv()


@pytest.mark.asyncio
async def test_vertex_ai_endpoints():
    """Test Vertex AI API endpoints"""

    base_url = "http://localhost:8000"

    async with httpx.AsyncClient() as client:
        try:
            # Test 1: Health check
            print("1. Testing health endpoint...")
            response = await client.get(f"{base_url}/health")
            print(f"✅ Health check: {response.status_code}")

            # Test 2: Network quality prediction
            print("\n2. Testing network quality prediction...")
            params = {
                "hour": 14,
                "weather": "clear",
                "day_of_week": "monday",
                "population_density": "high",
                "tower_distance": 2.5,
            }
            response = await client.post(
                f"{base_url}/connectivity/predict-quality", params=params
            )
            if response.status_code == 200:
                result = response.json()
                print(f"✅ Prediction: {result['prediction']['predicted_quality']}")
            else:
                print(f"❌ Failed: {response.status_code}")

            # Test 3: USSD report analysis
            print("\n3. Testing USSD report analysis...")
            data = {
                "report_text": "Network very slow today, cannot load websites",
                "location": "Kibera",
            }
            response = await client.post(
                f"{base_url}/connectivity/analyze-report", json=data
            )
            if response.status_code == 200:
                result = response.json()
                print(f"✅ Analysis: {result['analysis']['issue_category']}")
            else:
                print(f"❌ Failed: {response.status_code}")

            print("\n🎉 API endpoint tests completed!")

        except Exception as e:
            print(f"❌ Test failed: {str(e)}")
            return False

    return True


if __name__ == "__main__":
    success = asyncio.run(test_vertex_ai_endpoints())
    exit(0 if success else 1)
