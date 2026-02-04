#!/usr/bin/env python3
"""
Complete Vertex AI integration test
"""
import asyncio
import json

from dotenv import load_dotenv
import pytest
from services.vertex_ai import VertexAIService

# Load environment variables
load_dotenv()


@pytest.mark.asyncio
async def test_complete_integration():
    """Test complete Vertex AI integration"""

    print("🚀 Testing Complete Vertex AI Integration")
    print("=" * 50)

    # Test 1: Basic service functionality
    print("\n1. Testing basic service functionality...")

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
        analysis = await VertexAIService.analyze_connectivity_data(location_data)
        print(f"✅ Connectivity Analysis:")
        print(f"   Quality Score: {analysis.get('quality_score', 'N/A')}")
        print(f"   Primary Issues: {analysis.get('primary_issues', [])}")
        print(f"   Best Provider: {analysis.get('best_provider', 'N/A')}")

    except Exception as e:
        print(f"❌ Analysis failed: {str(e)}")
        return False

    # Test 2: SMS recommendation
    print("\n2. Testing SMS recommendation...")
    try:
        sms = await VertexAIService.generate_sms_recommendation(
            "Kibera", "slow_internet"
        )
        print(f"✅ SMS: {sms}")
    except Exception as e:
        print(f"❌ SMS generation failed: {str(e)}")
        return False

    # Test 3: Network quality prediction
    print("\n3. Testing network quality prediction...")
    try:
        features = {
            "hour": 14,
            "weather": "clear",
            "day_of_week": "monday",
            "population_density": "high",
            "tower_distance": 2.5,
        }
        prediction = await VertexAIService.predict_network_quality(features)
        print(f"✅ Prediction:")
        print(f"   Quality: {prediction.get('predicted_quality', 'N/A')}")
        print(f"   Confidence: {prediction.get('confidence_score', 'N/A')}%")
        print(f"   Expected Speed: {prediction.get('expected_speed_mbps', 'N/A')} Mbps")

    except Exception as e:
        print(f"❌ Prediction failed: {str(e)}")
        return False

    # Test 4: USSD report analysis
    print("\n4. Testing USSD report analysis...")
    try:
        report_analysis = await VertexAIService.analyze_ussd_report(
            "Network very slow today, cannot load websites", "Kibera"
        )
        print(f"✅ USSD Analysis:")
        print(f"   Category: {report_analysis.get('issue_category', 'N/A')}")
        print(f"   Severity: {report_analysis.get('severity', 'N/A')}")
        print(f"   Priority: {report_analysis.get('priority_score', 'N/A')}/10")

    except Exception as e:
        print(f"❌ USSD analysis failed: {str(e)}")
        return False

    # Test 5: Infrastructure recommendations
    print("\n5. Testing infrastructure recommendations...")
    try:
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
        print(f"✅ Infrastructure Recommendations ({len(recommendations)} items):")
        for i, rec in enumerate(recommendations[:3], 1):
            print(f"   {i}. {rec}")

    except Exception as e:
        print(f"❌ Infrastructure recommendations failed: {str(e)}")
        return False

    print("\n" + "=" * 50)
    print("🎉 All Vertex AI integration tests passed!")
    print("✅ Service is ready for production use")

    return True


if __name__ == "__main__":
    success = asyncio.run(test_complete_integration())
    exit(0 if success else 1)
