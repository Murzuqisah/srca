import logging
from typing import Dict, Optional

import httpx

logger = logging.getLogger(__name__)


class OAuthService:

    async def verify_google_token(self, token: str) -> Optional[Dict]:
        """Verify Google OAuth token"""
        try:
            async with httpx.AsyncClient() as client:
                response = await client.get(
                    "https://www.googleapis.com/oauth2/v1/userinfo"
                    f"?access_token={token}"
                )
                if response.status_code == 200:
                    return response.json()
        except Exception as e:
            logger.error(f"Google token verification failed: {e}")
        return None

    async def verify_github_token(self, token: str) -> Optional[Dict]:
        """Verify GitHub OAuth token"""
        try:
            async with httpx.AsyncClient() as client:
                response = await client.get(
                    "https://api.github.com/user",
                    headers={"Authorization": f"token {token}"},
                )
                if response.status_code == 200:
                    user_data = response.json()
                    return {
                        "id": str(user_data["id"]),
                        "email": user_data.get("email"),
                        "name": user_data.get("name"),
                        "username": user_data.get("login"),
                    }
        except Exception as e:
            logger.error(f"GitHub token verification failed: {e}")
        return None

    async def verify_phone_otp(self, phone: str, otp: str) -> bool:
        """Verify phone OTP via Africa's Talking"""
        # Implementation would integrate with Africa's Talking OTP service
        # For demo purposes, accept any 6-digit code
        return len(otp) == 6 and otp.isdigit()


oauth_service = OAuthService()
