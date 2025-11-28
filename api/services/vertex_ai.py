import json
from typing import Any, Dict, List, Optional

# Prefer the official SDK but allow a local stub fallback for tests/environments
try:
    import google.generativeai as genai
except Exception:
    # Import a local stub placed in the `api/` package root (test environment)
    import stub_generativeai as genai

from core.config import settings

# Configure Gemini
genai.configure(api_key=settings.GEMINI_API_KEY)
model = genai.GenerativeModel("gemini-pro")


class VertexAIService:

    @staticmethod
    async def get_geographical_context(
        location: str,
        latitude: Optional[float] = None,
        longitude: Optional[float] = None,
    ) -> Dict[str, Any]:
        """Get geographical and demographic context for a location"""
        context = {
            "location": location,
            "country": "Kenya",  # Default for African context
            "population_density": "medium",
            "terrain": "mixed",
            "climate": "tropical",
            "infrastructure_level": "developing",
            "economic_status": "lower-middle-income",
            "connectivity_challenges": [
                "Limited infrastructure",
                "High costs",
                "Power reliability",
            ],
        }

        # Enhanced context based on known African locations
        location_lower = location.lower()

        if "nairobi" in location_lower or "kibera" in location_lower:
            context.update(
                {
                    "country": "Kenya",
                    "population_density": "very_high",
                    "terrain": "urban_slum",
                    "infrastructure_level": "mixed",
                    "major_providers": ["Safaricom", "Airtel", "Telkom"],
                    "connectivity_challenges": [
                        "Network congestion",
                        "Affordability",
                        "Device access",
                    ],
                }
            )
        elif "lagos" in location_lower:
            context.update(
                {
                    "country": "Nigeria",
                    "population_density": "very_high",
                    "terrain": "coastal_urban",
                    "major_providers": ["MTN", "Airtel", "Glo", "9mobile"],
                    "connectivity_challenges": [
                        "Traffic congestion affecting towers",
                        "Power outages",
                        "High data costs",
                    ],
                }
            )
        elif "cape town" in location_lower or "johannesburg" in location_lower:
            context.update(
                {
                    "country": "South Africa",
                    "infrastructure_level": "good",
                    "major_providers": ["Vodacom", "MTN", "Cell C", "Telkom"],
                    "connectivity_challenges": [
                        "Load shedding",
                        "Infrastructure theft",
                        "Digital divide",
                    ],
                }
            )
        elif "accra" in location_lower:
            context.update(
                {
                    "country": "Ghana",
                    "major_providers": ["MTN", "Vodafone", "AirtelTigo"],
                    "connectivity_challenges": [
                        "Rural coverage gaps",
                        "Affordability",
                        "Network quality",
                    ],
                }
            )
        elif "kampala" in location_lower:
            context.update(
                {
                    "country": "Uganda",
                    "major_providers": ["MTN", "Airtel", "Africell"],
                    "connectivity_challenges": [
                        "Rural connectivity",
                        "Power infrastructure",
                        "Device affordability",
                    ],
                }
            )
        elif "dar es salaam" in location_lower:
            context.update(
                {
                    "country": "Tanzania",
                    "major_providers": ["Vodacom", "Airtel", "Tigo", "Halotel"],
                    "connectivity_challenges": [
                        "Rural coverage",
                        "Infrastructure costs",
                        "Regulatory issues",
                    ],
                }
            )

        # Add rural context indicators
        rural_indicators = ["village", "rural", "remote", "countryside", "farm"]
        if any(indicator in location_lower for indicator in rural_indicators):
            context.update(
                {
                    "population_density": "low",
                    "terrain": "rural",
                    "infrastructure_level": "limited",
                    "connectivity_challenges": [
                        "Distance to towers",
                        "Power access",
                        "Maintenance costs",
                        "Low population density",
                    ],
                }
            )

        return context

    @staticmethod
    async def get_real_time_network_data(location: str) -> Dict[str, Any]:
        """Get real-time network performance data (simulated for now)"""
        context = await VertexAIService.get_geographical_context(location)

        base_performance = {
            "timestamp": "2024-01-15T10:30:00Z",
            "data_source": "simulated",
            "coverage_quality": "fair",
            "average_download_speed": 5.2,
            "average_upload_speed": 1.8,
            "average_latency": 120,
            "network_availability": 85.5,
            "peak_hours": ["18:00-22:00"],
            "off_peak_hours": ["02:00-06:00"],
        }

        # Adjust based on location context
        if context["population_density"] == "very_high":
            base_performance.update(
                {
                    "coverage_quality": "good",
                    "average_download_speed": 12.5,
                    "average_upload_speed": 4.2,
                    "average_latency": 80,
                    "network_availability": 92.0,
                    "congestion_risk": "high",
                }
            )
        elif context["infrastructure_level"] == "limited":
            base_performance.update(
                {
                    "coverage_quality": "poor",
                    "average_download_speed": 2.1,
                    "average_upload_speed": 0.8,
                    "average_latency": 250,
                    "network_availability": 65.0,
                    "congestion_risk": "low",
                }
            )

        return base_performance

    @staticmethod
    async def analyze_connectivity_data(
        location_data: Dict[str, Any],
    ) -> Dict[str, Any]:
        """Analyze connectivity data and provide insights with geographical context"""
        location_name = location_data.get("name", "Unknown Location")

        # Get enhanced geographical context
        geo_context = await VertexAIService.get_geographical_context(location_name)
        network_data = await VertexAIService.get_real_time_network_data(location_name)

        prompt = f"""
        Analyze this rural connectivity data with enhanced geographical context:

        LOCATION DATA:
        Location: {location_name}
        Population: {location_data.get('population', 0)}
        Recent connectivity reports: {location_data.get('connectivity_reports', [])}
        Network types available: {location_data.get('network_types', [])}
        Average signal strength: {location_data.get('avg_signal_strength', 'Unknown')}

        GEOGRAPHICAL CONTEXT:
        Country: {geo_context['country']}
        Population Density: {geo_context['population_density']}
        Terrain: {geo_context['terrain']}
        Infrastructure Level: {geo_context['infrastructure_level']}
        Major Providers: {geo_context.get('major_providers', [])}
        Local Challenges: {geo_context['connectivity_challenges']}

        REAL-TIME NETWORK DATA:
        Coverage Quality: {network_data['coverage_quality']}
        Average Download Speed: {network_data['average_download_speed']} Mbps
        Network Availability: {network_data['network_availability']}%
        Peak Hours: {network_data['peak_hours']}

        Provide comprehensive analysis in JSON format with:
        1. quality_score (0-100) - considering local context
        2. primary_issues (list of main problems specific to this region)
        3. recommendations (actionable suggestions for this African context)
        4. best_provider (from available local providers)
        5. optimal_times (best hours considering local usage patterns)
        6. infrastructure_needs (improvements needed for this terrain/context)
        7. cost_considerations (affordability factors for this region)
        8. emergency_alternatives (backup connectivity options)

        Focus on practical, culturally appropriate solutions for {geo_context['country']} rural communities.
        """

        try:
            response = model.generate_content(prompt)
            analysis = json.loads(response.text.strip())

            # Add geographical context to response
            analysis["geographical_context"] = geo_context
            analysis["network_performance"] = network_data

            return analysis
        except Exception as e:
            return {
                "quality_score": 50,
                "primary_issues": ["Data analysis unavailable"],
                "recommendations": ["Contact local ISP for support"],
                "best_provider": (
                    geo_context.get("major_providers", ["Unknown"])[0]
                    if geo_context.get("major_providers")
                    else "Unknown"
                ),
                "optimal_times": ["6:00-9:00 AM", "7:00-10:00 PM"],
                "infrastructure_needs": ["Signal strength assessment needed"],
                "cost_considerations": ["Evaluate affordable data plans"],
                "emergency_alternatives": ["SMS-based services", "Community Wi-Fi"],
                "geographical_context": geo_context,
                "network_performance": network_data,
            }

    @staticmethod
    async def generate_sms_recommendation(location: str, issue_type: str) -> str:
        """Generate SMS recommendation for connectivity issues"""
        prompt = f"""
        Generate a helpful SMS message (max 160 characters) for a rural African community member in {location}
        reporting: {issue_type}

        Provide practical, actionable advice. Be concise and supportive.
        """

        try:
            response = model.generate_content(prompt)
            return response.text.strip()[:160]
        except Exception:
            return f"Thank you for reporting {issue_type} in {location}. We're working to improve connectivity in your area."

    @staticmethod
    async def get_enhanced_location_insights(
        location: str,
        latitude: Optional[float] = None,
        longitude: Optional[float] = None,
    ) -> Dict[str, Any]:
        """Get comprehensive location insights with geographical context"""
        geo_context = await VertexAIService.get_geographical_context(
            location, latitude, longitude
        )
        network_data = await VertexAIService.get_real_time_network_data(location)

        prompt = f"""
        Provide comprehensive connectivity insights for this African location:

        LOCATION: {location}
        GEOGRAPHICAL CONTEXT:
        - Country: {geo_context['country']}
        - Population Density: {geo_context['population_density']}
        - Terrain: {geo_context['terrain']}
        - Infrastructure Level: {geo_context['infrastructure_level']}
        - Major Providers: {geo_context.get('major_providers', [])}
        - Local Challenges: {geo_context['connectivity_challenges']}

        CURRENT NETWORK STATUS:
        - Coverage Quality: {network_data['coverage_quality']}
        - Average Speeds: {network_data['average_download_speed']} Mbps
        - Network Availability: {network_data['network_availability']}%

        Provide comprehensive analysis in JSON format with:
        1. overall_connectivity_score (0-100)
        2. strengths (what works well in this location)
        3. weaknesses (main connectivity challenges)
        4. opportunities (potential improvements)
        5. threats (risks to connectivity)
        6. recommended_providers (ranked list with reasons)
        7. optimal_usage_strategy (when and how to use connectivity)
        8. cost_optimization_tips (how to reduce data costs)
        9. emergency_backup_options (alternatives when main networks fail)
        10. infrastructure_investment_priorities (what needs improvement first)

        Focus on practical, actionable insights for {geo_context['country']} context.
        """

        try:
            response = model.generate_content(prompt)
            insights = json.loads(response.text.strip())

            # Add context data
            insights["geographical_context"] = geo_context
            insights["network_performance"] = network_data
            insights["analysis_timestamp"] = "2024-01-15T10:30:00Z"

            return insights
        except Exception as e:
            return {
                "overall_connectivity_score": 65,
                "strengths": ["Mobile network coverage available"],
                "weaknesses": geo_context["connectivity_challenges"],
                "opportunities": ["Infrastructure development potential"],
                "threats": ["Power reliability issues", "Economic constraints"],
                "recommended_providers": geo_context.get(
                    "major_providers", ["Unknown"]
                ),
                "optimal_usage_strategy": [
                    "Use during off-peak hours",
                    "Monitor signal strength",
                ],
                "cost_optimization_tips": [
                    "Use Wi-Fi when available",
                    "Choose appropriate data plans",
                ],
                "emergency_backup_options": [
                    "SMS services",
                    "Community Wi-Fi",
                    "Satellite connectivity",
                ],
                "infrastructure_investment_priorities": [
                    "Cell tower expansion",
                    "Power infrastructure",
                ],
                "geographical_context": geo_context,
                "network_performance": network_data,
                "analysis_timestamp": "2024-01-15T10:30:00Z",
                "error": str(e),
            }

    @staticmethod
    async def predict_network_quality(features: Dict[str, Any]) -> Dict[str, Any]:
        """Predict network quality with enhanced geographical context"""
        location = features.get("location", "Unknown")
        geo_context = await VertexAIService.get_geographical_context(location)
        network_data = await VertexAIService.get_real_time_network_data(location)

        prompt = f"""
        Predict network connectivity quality with comprehensive context:

        TEMPORAL FACTORS:
        Time of day: {features.get('hour', 12)}
        Weather: {features.get('weather', 'clear')}
        Day of week: {features.get('day_of_week', 'weekday')}
        Season: {features.get('season', 'dry')}

        GEOGRAPHICAL CONTEXT:
        Location: {location}
        Country: {geo_context['country']}
        Population density: {geo_context['population_density']}
        Terrain: {geo_context['terrain']}
        Infrastructure level: {geo_context['infrastructure_level']}
        Distance to tower: {features.get('tower_distance', 'unknown')} km

        NETWORK CONDITIONS:
        Current coverage: {network_data['coverage_quality']}
        Average speeds: {network_data['average_download_speed']} Mbps down
        Network availability: {network_data['network_availability']}%
        Peak congestion hours: {network_data['peak_hours']}

        REGIONAL FACTORS:
        Major providers: {geo_context.get('major_providers', [])}
        Local challenges: {geo_context['connectivity_challenges']}
        Economic context: {geo_context['economic_status']}

        Historical reports: {features.get('recent_issues', [])}

        Return comprehensive JSON prediction with:
        1. predicted_quality (excellent/good/fair/poor)
        2. confidence_score (0-100)
        3. expected_speed_mbps (realistic for this region)
        4. congestion_risk (low/medium/high)
        5. recommendation (context-specific advice)
        6. weather_impact (how weather affects connectivity here)
        7. peak_performance_window (best time slots)
        8. provider_recommendation (best local provider)
        9. cost_estimate (typical data costs in this region)
        10. reliability_factors (what affects consistency)

        Consider {geo_context['country']} specific factors like power infrastructure, seasonal patterns, and local usage behaviors.
        """

        try:
            response = model.generate_content(prompt)
            prediction = json.loads(response.text.strip())

            # Add context data
            prediction["geographical_context"] = geo_context
            prediction["current_network_status"] = network_data

            return prediction
        except Exception:
            return {
                "predicted_quality": "fair",
                "confidence_score": 70,
                "expected_speed_mbps": network_data["average_download_speed"],
                "congestion_risk": network_data.get("congestion_risk", "medium"),
                "recommendation": f"Best connectivity expected during {network_data['off_peak_hours']}",
                "weather_impact": "Minimal impact expected",
                "peak_performance_window": network_data["off_peak_hours"],
                "provider_recommendation": (
                    geo_context.get("major_providers", ["Unknown"])[0]
                    if geo_context.get("major_providers")
                    else "Unknown"
                ),
                "cost_estimate": "Moderate data costs typical for region",
                "reliability_factors": geo_context["connectivity_challenges"],
                "geographical_context": geo_context,
                "current_network_status": network_data,
            }

    @staticmethod
    async def analyze_ussd_report(report_text: str, location: str) -> Dict[str, Any]:
        """Analyze USSD report and categorize the issue"""
        prompt = f"""
        Analyze this connectivity report from {location}:
        "{report_text}"

        Categorize and return JSON with:
        1. issue_category (signal/speed/cost/outage/quality)
        2. severity (low/medium/high/critical)
        3. suggested_action (what should be done)
        4. priority_score (1-10)
        5. summary (brief description)
        """

        try:
            response = model.generate_content(prompt)
            analysis = json.loads(response.text.strip())
            return analysis
        except Exception:
            return {
                "issue_category": "general",
                "severity": "medium",
                "suggested_action": "Monitor and investigate further",
                "priority_score": 5,
                "summary": "Connectivity issue reported",
            }

    @staticmethod
    async def generate_infrastructure_recommendations(
        area_data: Dict[str, Any],
    ) -> List[str]:
        """Generate infrastructure improvement recommendations"""
        prompt = f"""
        Based on this rural area data, suggest infrastructure improvements:

        Area: {area_data.get('name')}
        Population: {area_data.get('population')}
        Current issues: {area_data.get('common_issues', [])}
        Available networks: {area_data.get('networks', [])}
        Geographic challenges: {area_data.get('terrain', 'mixed')}

        Provide 3-5 specific, actionable infrastructure recommendations for improving connectivity.
        Focus on cost-effective solutions suitable for rural African contexts.
        """

        try:
            response = model.generate_content(prompt)
            recommendations = response.text.strip().split("\n")
            return [rec.strip("- ").strip() for rec in recommendations if rec.strip()]
        except Exception:
            return [
                "Install additional cell towers in high-traffic areas",
                "Improve fiber optic backbone connectivity",
                "Deploy solar-powered network equipment",
                "Establish community Wi-Fi hotspots",
                "Partner with local ISPs for coverage expansion",
            ]
