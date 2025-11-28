from typing import Any, Dict

from services.map_service import map_service
from services.sms_service import sms_service


class USSDService:

    def __init__(self):
        self.sessions = {}

    async def handle_ussd_request(
        self, session_id: str, phone_number: str, text: str
    ) -> Dict[str, Any]:
        """Handle USSD request for network coverage"""

        if text == "":
            # Initial menu
            return {
                "response": "CON Welcome to SRCA Network Coverage\n1. Check My Coverage\n2. Report Issue\n3. Find Best Signal\n4. Network Tips"
            }

        parts = text.split("*")

        if len(parts) == 1:
            if parts[0] == "1":
                return {
                    "response": "CON Enter your location:\n1. Nairobi\n2. Lagos\n3. Cape Town\n4. Other"
                }
            elif parts[0] == "2":
                return {
                    "response": "CON Report Network Issue:\n1. No Signal\n2. Slow Internet\n3. High Cost\n4. Outage"
                }
            elif parts[0] == "3":
                return {
                    "response": "CON Find Best Signal:\n1. Current Location\n2. Nearby Areas\n3. Best Times"
                }
            elif parts[0] == "4":
                return {
                    "response": "END Network Tips:\n- Move to higher ground\n- Avoid peak hours (6-9PM)\n- Use WiFi when available\n- Restart phone if issues persist"
                }

        elif len(parts) == 2:
            if parts[0] == "1":  # Coverage check
                location_map = {"1": "Nairobi", "2": "Lagos", "3": "Cape Town"}
                location = location_map.get(parts[1], "Unknown")

                # Get coverage data
                towers = map_service.generate_cell_towers()
                coverage = self._get_location_coverage(location, towers)

                # Send SMS with detailed info
                await sms_service.send_coverage_alert(phone_number, coverage)

                return {
                    "response": f"END Coverage for {location}:\nProvider: {coverage['provider']}\nSignal: {coverage['quality']}\nDetailed info sent via SMS"
                }

            elif parts[0] == "2":  # Report issue
                issue_map = {
                    "1": "No Signal",
                    "2": "Slow Internet",
                    "3": "High Cost",
                    "4": "Outage",
                }
                issue = issue_map.get(parts[1], "Unknown Issue")

                # Send confirmation SMS
                message = f"SRCA: Your '{issue}' report received. Reference: {session_id[:8]}. We're investigating."
                await sms_service.send_sms([phone_number], message)

                return {
                    "response": f"END Thank you! Your '{issue}' report has been logged. SMS confirmation sent."
                }

        return {
            "response": "END Invalid selection. Please try again by dialing *123*1#"
        }

    def _get_location_coverage(self, location: str, towers: list) -> Dict[str, Any]:
        """Get coverage data for a location"""
        location_coords = {
            "Nairobi": (-1.2921, 36.8219),
            "Lagos": (6.4541, 3.3947),
            "Cape Town": (-33.9249, 18.4241),
        }

        if location in location_coords:
            lat, lng = location_coords[location]
            coverage = map_service.get_user_coverage(lat, lng, towers)

            signal = coverage["signal_strength"]
            if signal > -70:
                quality = "Excellent"
            elif signal > -85:
                quality = "Good"
            elif signal > -100:
                quality = "Fair"
            else:
                quality = "Poor"

            coverage["quality"] = quality
            return coverage

        return {
            "provider": "Unknown",
            "signal_strength": -120,
            "quality": "No Coverage",
        }


ussd_service = USSDService()
