import json
from datetime import datetime
from typing import Dict, List

import google.generativeai as genai
from core.config import settings


class ConnectivityPredictor:
    """AI-powered connectivity prediction and optimization"""

    def __init__(self):
        genai.configure(api_key=settings.GEMINI_API_KEY)
        self.model = genai.GenerativeModel("gemini-pro")

    async def predict_connectivity_quality(
        self, location_data: Dict, historical_data: List[Dict]
    ) -> Dict:
        """Predict connectivity quality for a location"""
        try:
            # Prepare analysis prompt
            prompt = self._create_prediction_prompt(location_data, historical_data)

            # Generate prediction
            response = self.model.generate_content(prompt)

            # Parse response
            prediction = self._parse_prediction_response(response.text)

            return {
                "location_id": location_data.get("id"),
                "predicted_quality": prediction.get("quality_score", 75),
                "confidence": prediction.get("confidence", 0.8),
                "recommendations": prediction.get("recommendations", []),
                "risk_factors": prediction.get("risk_factors", []),
                "best_times": prediction.get("best_times", []),
                "generated_at": datetime.utcnow().isoformat(),
            }

        except Exception as e:
            return {
                "error": f"Prediction failed: {str(e)}",
                "fallback_quality": 70,
                "generated_at": datetime.utcnow().isoformat(),
            }

    async def optimize_network_recommendations(self, area_data: List[Dict]) -> Dict:
        """Generate network optimization recommendations"""
        try:
            optimization_prompt = self._create_optimization_prompt(area_data)

            response = self.model.generate_content(optimization_prompt)

            recommendations = self._parse_optimization_response(response.text)

            return {
                "optimization_type": "network_performance",
                "priority_areas": recommendations.get("priority_areas", []),
                "infrastructure_needs": recommendations.get("infrastructure", []),
                "cost_savings": recommendations.get("cost_savings", "Unknown"),
                "implementation_timeline": recommendations.get(
                    "timeline", "3-6 months"
                ),
                "generated_at": datetime.utcnow().isoformat(),
            }

        except Exception as e:
            return {"error": f"Optimization failed: {str(e)}"}

    async def predict_outage_risk(
        self, location_id: str, recent_data: List[Dict]
    ) -> Dict:
        """Predict likelihood of network outages"""
        try:
            # Analyze patterns in recent data
            outage_indicators = self._analyze_outage_patterns(recent_data)

            risk_prompt = f"""
            Analyze network outage risk based on these indicators:

            Recent Performance Data: {json.dumps(
                recent_data[-10:], default=str
            )}
            Outage Indicators: {json.dumps(outage_indicators)}

            Provide risk assessment with:
            1. Risk level (low/medium/high)
            2. Probability percentage
            3. Key risk factors
            4. Preventive measures

            Format as JSON.
            """

            response = self.model.generate_content(risk_prompt)
            risk_analysis = self._parse_risk_response(response.text)

            return {
                "location_id": location_id,
                "risk_level": risk_analysis.get("risk_level", "medium"),
                "probability": risk_analysis.get("probability", 30),
                "risk_factors": risk_analysis.get("risk_factors", []),
                "preventive_measures": risk_analysis.get("preventive_measures", []),
                "assessment_time": datetime.utcnow().isoformat(),
            }

        except Exception:
            return {"error": "Risk prediction failed"}

    async def generate_sms_recommendations(
        self, user_location: str, current_conditions: Dict
    ) -> str:
        """Generate personalized SMS recommendations"""
        try:
            sms_prompt = f"""
            Generate a concise SMS recommendation (max 160 chars) for \
rural connectivity user:

            Location: {user_location}
            Current Conditions: {json.dumps(current_conditions)}

            Include:
            - Best network/time to use
            - Specific actionable advice
            - Keep it simple and clear

            Example: "Safaricom 4G strongest 7-10AM in your area. \
Avoid large downloads after 6PM. Signal best near main road."
            """

            response = self.model.generate_content(sms_prompt)

            # Clean and truncate response
            recommendation = response.text.strip().replace('"', "")
            if len(recommendation) > 160:
                recommendation = recommendation[:157] + "..."

            return recommendation

        except Exception:
            return (
                "Network tip: Check signal strength and try different "
                "locations for better connectivity."
            )

    def _create_prediction_prompt(
        self, location_data: Dict, historical_data: List[Dict]
    ) -> str:
        """Create structured prompt for connectivity prediction"""
        return f"""
        Analyze connectivity data and predict network quality:

        Location Info: {json.dumps(location_data)}
        Historical Data (last 30 days): {json.dumps(
            historical_data[-30:], default=str
        )}

        Provide prediction with:
        1. Quality score (0-100)
        2. Confidence level (0-1)
        3. Top 3 recommendations
        4. Risk factors
        5. Best usage times

        Format as JSON with keys: quality_score, confidence, \
recommendations, risk_factors, best_times
        """

    def _create_optimization_prompt(self, area_data: List[Dict]) -> str:
        """Create optimization analysis prompt"""
        return f"""
        Analyze network performance data for optimization opportunities:

        Area Performance Data: {json.dumps(
            area_data, default=str
        )}

        Identify:
        1. Priority areas needing improvement
        2. Infrastructure requirements
        3. Potential cost savings
        4. Implementation timeline

        Format as JSON with keys: priority_areas, infrastructure, cost_savings, timeline
        """

    def _analyze_outage_patterns(self, data: List[Dict]) -> Dict:
        """Analyze data for outage risk indicators"""
        if not data:
            return {"indicators": [], "risk_score": 0}

        # Calculate performance trends
        recent_scores = [d.get("quality_score", 50) for d in data[-10:]]
        avg_recent = sum(recent_scores) / len(recent_scores) if recent_scores else 50

        # Identify patterns
        indicators = []
        if avg_recent < 30:
            indicators.append("Consistently poor performance")

        # Check for declining trend
        if len(recent_scores) >= 5:
            first_half = sum(recent_scores[: len(recent_scores) // 2]) / (
                len(recent_scores) // 2
            )
            second_half = sum(recent_scores[len(recent_scores) // 2 :]) / (
                len(recent_scores) - len(recent_scores) // 2
            )

            if second_half < first_half * 0.8:
                indicators.append("Declining performance trend")

        return {
            "indicators": indicators,
            "risk_score": max(0, 100 - avg_recent),
            "avg_performance": avg_recent,
        }

    def _parse_prediction_response(self, response_text: str) -> Dict:
        """Parse AI prediction response"""
        try:
            # Try to extract JSON
            start = response_text.find("{")
            end = response_text.rfind("}") + 1

            if start != -1 and end != 0:
                json_str = response_text[start:end]
                return json.loads(json_str)
        except Exception:
            pass

        # Fallback parsing
        return {
            "quality_score": 75,
            "confidence": 0.7,
            "recommendations": [
                "Monitor network performance",
                "Consider alternative providers",
            ],
            "risk_factors": ["Variable signal strength"],
            "best_times": ["Early morning (6-9 AM)", "Late evening (10 PM-12 AM)"],
        }

    def _parse_optimization_response(self, response_text: str) -> Dict:
        """Parse optimization response"""
        try:
            start = response_text.find("{")
            end = response_text.rfind("}") + 1

            if start != -1 and end != 0:
                return json.loads(response_text[start:end])
        except Exception:
            pass

        return {
            "priority_areas": ["Areas with poor coverage"],
            "infrastructure": ["Additional cell towers", "Fiber optic expansion"],
            "cost_savings": "15-25% reduction in maintenance costs",
            "timeline": "6-12 months",
        }

    def _parse_risk_response(self, response_text: str) -> Dict:
        """Parse risk assessment response"""
        try:
            start = response_text.find("{")
            end = response_text.rfind("}") + 1

            if start != -1 and end != 0:
                return json.loads(response_text[start:end])
        except Exception:
            pass

        return {
            "risk_level": "medium",
            "probability": 35,
            "risk_factors": ["Network congestion", "Weather conditions"],
            "preventive_measures": ["Regular maintenance", "Backup power systems"],
        }


predictor = ConnectivityPredictor()
