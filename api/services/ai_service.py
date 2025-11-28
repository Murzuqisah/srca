import json
import logging
from typing import Dict, List

import google.generativeai as genai
from core.config import settings

logger = logging.getLogger(__name__)


class AIService:
    def __init__(self):
        genai.configure(api_key=settings.GEMINI_API_KEY)
        self.model = genai.GenerativeModel("gemini-pro")

    async def analyze_connectivity(self, connectivity_data: List[Dict]) -> Dict:
        """Analyze connectivity data using Vertex AI"""
        try:
            if not connectivity_data:
                return {"error": "No data provided for analysis"}

            # Prepare data for analysis
            analysis_prompt = self._create_analysis_prompt(connectivity_data)

            # Generate analysis
            response = self.model.generate_content(analysis_prompt)

            # Parse response
            analysis = self._parse_analysis_response(response.text)

            return analysis

        except Exception as e:
            logger.error(f"AI analysis failed: {e}")
            return {"error": "AI analysis unavailable", "details": str(e)}

    def _create_analysis_prompt(self, data: List[Dict]) -> str:
        """Create structured prompt for AI analysis"""
        data_summary = {
            "total_records": len(data),
            "avg_download_speed": sum(d.get("download_speed", 0) for d in data)
            / len(data),
            "avg_upload_speed": sum(d.get("upload_speed", 0) for d in data) / len(data),
            "avg_latency": (sum(d.get("latency", 0) for d in data) / len(data)),
            "signal_distribution": self._get_signal_distribution(data),
            "network_types": list(set(d.get("network_type", "") for d in data)),
        }

        return f"""
        Analyze this rural connectivity data and provide insights:

        Data Summary: {json.dumps(data_summary, indent=2)}

        Please provide:
        1. Overall connectivity quality assessment (score 0-100)
        2. Key issues identified
        3. Specific recommendations for improvement
        4. Predicted trends

        Format response as JSON with keys: quality_score, issues, \
recommendations, trends
        """

    def _get_signal_distribution(self, data: List[Dict]) -> Dict:
        """Calculate signal strength distribution"""
        distribution = {"poor": 0, "fair": 0, "good": 0, "excellent": 0}
        for record in data:
            signal = record.get("signal_strength", "").lower()
            if signal in distribution:
                distribution[signal] += 1
        return distribution

    def _parse_analysis_response(self, response_text: str) -> Dict:
        """Parse AI response into structured format"""
        try:
            # Try to extract JSON from response
            start = response_text.find("{")
            end = response_text.rfind("}") + 1

            if start != -1 and end != 0:
                json_str = response_text[start:end]
                return json.loads(json_str)
            else:
                # Fallback to text analysis
                return {
                    "quality_score": 75,  # Default score
                    "analysis": response_text,
                    "recommendations": [
                        "Improve network infrastructure",
                        "Monitor peak usage times",
                    ],
                    "trends": ["Data usage increasing", "Need for better coverage"],
                }

        except json.JSONDecodeError:
            return {
                "quality_score": 75,
                "analysis": response_text,
                "recommendations": ["Review network performance"],
                "trends": ["Connectivity patterns vary by location"],
            }


ai_service = AIService()
