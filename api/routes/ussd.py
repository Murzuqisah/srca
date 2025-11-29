from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, validator
import re

router = APIRouter()


class USSDRequest(BaseModel):
    phone_number: str
    session_id: str
    text: str
    
    @validator('phone_number')
    def validate_phone_number(cls, v):
        # Validate international phone number format
        if not re.match(r'^\+?[1-9]\d{1,14}$', v.replace(' ', '').replace('-', '')):
            raise ValueError('Invalid phone number format')
        return v
    
    @validator('session_id')
    def validate_session_id(cls, v):
        if not v or len(v.strip()) == 0:
            raise ValueError('Session ID cannot be empty')
        return v.strip()


class USSDResponse(BaseModel):
    response: str
    end_session: bool = False


@router.post("/", response_model=USSDResponse)
async def handle_ussd(request: USSDRequest):
    """Handle USSD requests for connectivity reporting"""
    try:
        # Validate request data
        if not request.phone_number or not request.session_id:
            raise HTTPException(status_code=400, detail="Missing required fields")

        text_parts = request.text.split("*") if request.text else []

        # Main menu
        if not request.text:
            return USSDResponse(
                response="CON Welcome to SRCA\n1. Report Issue\n2. Check Status\n3. Get Tips\n4. Emergency"
            )

        # Report Issue menu
        if request.text == "1":
            return USSDResponse(
                response="CON Select Issue:\n1. No Signal\n2. Slow Internet\n3. High Cost\n4. Outage\n5. Poor Calls"
            )

        # Check Status
        if request.text == "2":
            return USSDResponse(
                response="END Network status: GOOD. Signal: 75%. Best: 6-9 AM.",
                end_session=True,
            )

        # Get Tips
        if request.text == "3":
            return USSDResponse(
                response="END Tips: Use WiFi, check signal, restart phone",
                end_session=True,
            )

        # Emergency
        if request.text == "4":
            return USSDResponse(
                response="END Emergency: Police 999, Ambulance 911, Fire 998",
                end_session=True,
            )

        # Handle issue reporting with proper text parsing
        if request.text.startswith("1*") and len(text_parts) == 2:
            issue_types = {
                "1": "No Signal",
                "2": "Slow Internet",
                "3": "High Cost",
                "4": "Outage",
                "5": "Poor Calls",
            }

            issue_type = issue_types.get(text_parts[1])
            if issue_type:
                # Log the issue for tracking
                print(f"Issue reported: {issue_type} by {request.phone_number}")
                return USSDResponse(
                    response=f"END {issue_type} reported. SMS updates coming.",
                    end_session=True,
                )

        # Default response
        return USSDResponse(
            response="END Invalid option. Please dial *123*1# to start again.",
            end_session=True,
        )
    
    except ValueError as e:
        return USSDResponse(
            response="END Invalid input. Please dial *123*1# to start again.",
            end_session=True,
        )
    except Exception as e:
        print(f"USSD error for {request.phone_number}: {str(e)}")
        return USSDResponse(
            response="END Service temporarily unavailable. Please try again later.",
            end_session=True,
        )
