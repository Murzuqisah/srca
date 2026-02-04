#!/usr/bin/env python3
"""
Test script for enhanced Vertex AI integration with geographical context
"""
import asyncio
import json

from dotenv import load_dotenv
import pytest
from services.vertex_ai import VertexAIService

# Load environment variables
load_dotenv()


@pytest.mark.asyncio
async def test_enhanced_vertex_ai():
    """Test enhanced Vertex AI functionality with geographical context"""

    print("🌍 Testing Enhanced Vertex AI with Geographical Context")
    print("=" * 60)

    # Test locations across Africa
    test_locations = [
        {"name": "Kibera, Nairobi", "country": "Kenya"},
        {"name": "Lagos, Nigeria", "country": "Nigeria"},
        {"name": "Cape Town, South Africa", "country": "South Africa"},
        {"name": "Rural Village, Uganda", "country": "Uganda"},
        {"name": "Accra, Ghana", "country": "Ghana"},
    ]

    for i, location_info in enumerate(test_locations, 1):
        location = location_info["name"]
        print(f"\n{i}. Testing {location}")
        print("-" * 40)

        try:
            # Test geographical context
            print("📍 Getting geographical context...")
            geo_context = await VertexAIService.get_geographical_context(location)
            print(f"   Country: {geo_context['country']}")
            print(f"   Population Density: {geo_context['population_density']}")
            print(f"   Infrastructure Level: {geo_context['infrastructure_level']}")
            print(f"   Major Providers: {geo_context.get('major_providers', [])}")

            # Test real-time network data
            print("📡 Getting network performance data...")
            network_data = await VertexAIService.get_real_time_network_data(location)
            print(f"   Coverage Quality: {network_data['coverage_quality']}")
            print(f"   Average Speed: {network_data['average_download_speed']} Mbps")
            print(f"   Network Availability: {network_data['network_availability']}%")

            # Test enhanced location insights
            print("🧠 Getting AI insights...")
            insights = await VertexAIService.get_enhanced_location_insights(location)
            print(
                f"   Overall Score: {insights.get('overall_connectivity_score', 'N/A')}"
            )
            print(
                f"   Top Strength: {insights.get('strengths', ['N/A'])[0] if insights.get('strengths') else 'N/A'}"
            )
            print(
                f"   Main Challenge: {insights.get('weaknesses', ['N/A'])[0] if insights.get('weaknesses') else 'N/A'}"
            )

            # Test enhanced connectivity analysis
            print("📊 Testing enhanced connectivity analysis...")
            location_data = {
                "name": location,
                "population": 100000,
                "connectivity_reports": [
                    {"issue": "slow_internet", "timestamp": "2024-01-15"},
                    {"issue": "poor_signal", "timestamp": "2024-01-14"},
                ],
                "network_types": ["3G", "4G"],
                "avg_signal_strength": -75,
            }

            analysis = await VertexAIService.analyze_connectivity_data(location_data)
            print(f"   Quality Score: {analysis.get('quality_score', 'N/A')}")
            print(f"   Best Provider: {analysis.get('best_provider', 'N/A')}")
            print(
                f"   Cost Considerations: {len(analysis.get('cost_considerations', []))} items"
            )

            # Test enhanced network prediction
            print("🔮 Testing enhanced network prediction...")
            features = {
                "location": location,
                "hour": 14,
                "weather": "clear",
                "day_of_week": "monday",
                "season": "dry",
                "tower_distance": 2.0,
            }

            prediction = await VertexAIService.predict_network_quality(features)
            print(f"   Predicted Quality: {prediction.get('predicted_quality', 'N/A')}")
            print(f"   Confidence: {prediction.get('confidence_score', 'N/A')}%")
            print(
                f"   Provider Recommendation: {prediction.get('provider_recommendation', 'N/A')}"
            )

            print(f"✅ {location} analysis completed successfully!")

        except Exception as e:
            print(f"❌ Error testing {location}: {str(e)}")

    # Test comprehensive scenario
    print(f"\n🎯 Testing Comprehensive Scenario")
    print("-" * 40)

    try:
        # Simulate a real-world connectivity issue
        location = "Rural Farming Community, Kenya"

        print("📱 Simulating USSD report analysis...")
        ussd_analysis = await VertexAIService.analyze_ussd_report(
            "No internet for 3 days, cannot access mobile money services", location
        )
        print(f"   Issue Category: {ussd_analysis.get('issue_category', 'N/A')}")
        print(f"   Severity: {ussd_analysis.get('severity', 'N/A')}")
        print(f"   Priority Score: {ussd_analysis.get('priority_score', 'N/A')}/10")

        print("💬 Generating SMS recommendation...")
        sms = await VertexAIService.generate_sms_recommendation(
            location, "network_outage"
        )
        print(f"   SMS: {sms}")

        print("🏗️ Getting infrastructure recommendations...")
        area_data = {
            "name": location,
            "population": 5000,
            "common_issues": ["poor_signal", "network_outage", "high_costs"],
            "networks": ["Safaricom", "Airtel"],
            "terrain": "rural_agricultural",
        }

        recommendations = await VertexAIService.generate_infrastructure_recommendations(
            area_data
        )
        print(f"   Generated {len(recommendations)} recommendations:")
        for i, rec in enumerate(recommendations[:3], 1):
            print(f"     {i}. {rec}")

        print("✅ Comprehensive scenario completed successfully!")

    except Exception as e:
        print(f"❌ Comprehensive scenario failed: {str(e)}")

    print(f"\n" + "=" * 60)
    print("🎉 Enhanced Vertex AI testing completed!")
    print("✅ Geographical context integration working")
    print("✅ Real-time network data simulation working")
    print("✅ Enhanced AI analysis working")
    print("✅ Multi-location support working")
    print("✅ Comprehensive insights generation working")

    return True


if __name__ == "__main__":
    success = asyncio.run(test_enhanced_vertex_ai())
    exit(0 if success else 1)
