#!/usr/bin/env python3
"""
Test script for Vertex AI integration
"""
import asyncio
import os

from dotenv import load_dotenv
import pytest
from services.vertex_ai import VertexAIService

# Load environment variables
load_dotenv()


@pytest.mark.asyncio
async def test_vertex_ai():
    """Test all Vertex AI service methods"""

    # Check if API key is configured
    if not os.getenv("GEMINI_API_KEY"):
        print("❌ GEMINI_API_KEY not found in environment")
        print("Please set your API key in .env file")
        return False

    print("🔍 Testing Vertex AI Service...")

    # Test data
    location_data = {
        "name": "Kibera, Nairobi",
        "population": 250000,
        "connectivity_reports": [
            {"issue": "slow_internet", "timestamp": "2024-01-15"},
            {"issue": "no_signal", "timestamp": "2024-01-14"},
        ],
        "network_types": ["2G", "3G", "4G"],
        "avg_signal_strength": -85,
    }

    try:
        # Test 1: Analyze connectivity data
        print("\n1. Testing connectivity analysis...")
        analysis = await VertexAIService.analyze_connectivity_data(location_data)
        print(
            f"✅ Analysis completed: Quality score {analysis.get('quality_score', 'N/A')}"
        )

        # Test 2: Generate SMS recommendation
        print("\n2. Testing SMS recommendation...")
        sms = await VertexAIService.generate_sms_recommendation(
            "Kibera", "slow_internet"
        )
        print(f"✅ SMS generated: {sms[:50]}...")

        # Test 3: Predict network quality
        print("\n3. Testing network quality prediction...")
        features = {
            "hour": 14,
            "weather": "clear",
            "day_of_week": "monday",
            "population_density": "high",
            "tower_distance": 2.5,
        }
        prediction = await VertexAIService.predict_network_quality(features)
        print(f"✅ Prediction: {prediction.get('predicted_quality', 'N/A')}")

        # Test 4: Analyze USSD report
        print("\n4. Testing USSD report analysis...")
        report_analysis = await VertexAIService.analyze_ussd_report(
            "Network very slow today, cannot load websites", "Kibera"
        )
        print(f"✅ Report analyzed: {report_analysis.get('issue_category', 'N/A')}")

        # Test 5: Generate infrastructure recommendations
        print("\n5. Testing infrastructure recommendations...")
        area_data = {
            "name": "Kibera",
            "population": 250000,
            "common_issues": ["slow_internet", "poor_signal"],
            "networks": ["Safaricom", "Airtel"],
            "terrain": "urban_slum",
        }
        recommendations = await VertexAIService.generate_infrastructure_recommendations(
            area_data
        )
        print(f"✅ Generated {len(recommendations)} recommendations")

        print("\n🎉 All Vertex AI tests passed!")
        return True

    except Exception as e:
        print(f"❌ Test failed: {str(e)}")
        return False


if __name__ == "__main__":
    success = asyncio.run(test_vertex_ai())
    exit(0 if success else 1)
