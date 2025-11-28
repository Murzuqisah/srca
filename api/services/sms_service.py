from typing import Any, Dict, List

import httpx
from core.config import settings


class SMSService:

    def __init__(self):
        self.username = settings.AT_USERNAME
        self.api_key = settings.AT_API_KEY
        self.base_url = "https://api.sandbox.africastalking.com/version1"

    async def send_sms(self, phone_numbers: List[str], message: str) -> Dict[str, Any]:
        """Send SMS using Africa's Talking API"""
        url = f"{self.base_url}/messaging"

        headers = {
            "Accept": "application/json",
            "Content-Type": "application/x-www-form-urlencoded",
            "apiKey": self.api_key,
        }

        data = {
            "username": self.username,
            "to": ",".join(phone_numbers),
            "message": message,
            "from": "SRCA",
        }

        try:
            async with httpx.AsyncClient() as client:
                response = await client.post(url, headers=headers, data=data)

                if response.status_code == 201:
                    result = response.json()
                    return {
                        "success": True,
                        "message": "SMS sent successfully",
                        "recipients": result.get("SMSMessageData", {}).get(
                            "Recipients", []
                        ),
                        "cost": result.get("SMSMessageData", {}).get("Message", ""),
                    }
                else:
                    return {
                        "success": False,
                        "error": f"HTTP {response.status_code}: {response.text}",
                    }

        except Exception as e:
            return {"success": False, "error": f"SMS sending failed: {str(e)}"}

    async def send_coverage_alert(
        self, phone_number: str, coverage_data: Dict[str, Any]
    ) -> Dict[str, Any]:
        """Send network coverage alert SMS"""
        provider = coverage_data.get("provider", "Unknown")
        signal = coverage_data.get("signal_strength", -120)

        if signal > -70:
            quality = "Excellent"
        elif signal > -85:
            quality = "Good"
        elif signal > -100:
            quality = "Fair"
        else:
            quality = "Poor"

        message = f"SRCA Alert: {quality} {provider} coverage at your location. Signal: {signal}dBm. Best times: 6-9AM, 10PM-12AM."

        return await self.send_sms([phone_number], message)


sms_service = SMSService()
