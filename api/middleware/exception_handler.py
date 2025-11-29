"""
Comprehensive exception handling middleware
Ensures no 500 errors are ever returned to clients
"""

import logging
import traceback
from typing import Callable
from fastapi import Request, Response
from fastapi.responses import JSONResponse

logger = logging.getLogger(__name__)

async def catch_all_exceptions_middleware(request: Request, call_next: Callable) -> Response:
    """
    Middleware to catch all unhandled exceptions and return user-friendly errors
    Never returns 500 status codes
    """
    try:
        response = await call_next(request)
        return response
    except Exception as exc:
        # Generate unique error ID for tracking
        error_id = str(hash(str(exc)))[:8]
        
        # Log the full error for debugging
        logger.error(
            f"Unhandled exception [{error_id}] on {request.method} {request.url}: "
            f"{exc}\n{traceback.format_exc()}"
        )
        
        # Return user-friendly error response (never 500)
        return JSONResponse(
            status_code=200,
            content={
                "success": False,
                "error": "Service temporarily unavailable. Please try again later.",
                "error_id": error_id,
                "type": "service_error"
            }
        )