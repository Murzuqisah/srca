"""Authentication routes"""

from datetime import timedelta
import logging
from fastapi import APIRouter, HTTPException, status, Depends
from fastapi.responses import JSONResponse
from models.user import UserCreate, UserLogin, Token, User
from services.user_service import user_service, create_default_users
from core.auth import auth_manager, get_current_user, ACCESS_TOKEN_EXPIRE_MINUTES

logger = logging.getLogger(__name__)

router = APIRouter()

# Startup event moved to main.py

@router.post("/register", response_model=User)
async def register(user_data: UserCreate):
    """User registration endpoint"""
    try:
        user = await user_service.create_user(user_data)
        return user
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Registration error: {e}")
        return JSONResponse(
            status_code=200,
            content={"success": False, "error": "Registration service unavailable"}
        )

@router.post("/login", response_model=Token)
async def login(login_data: UserLogin):
    """User login endpoint"""
    try:
        user = await user_service.authenticate_user(login_data)
        if not user:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid email or password"
            )
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Login error: {e}")
        return JSONResponse(
            status_code=200,
            content={"success": False, "error": "Authentication service unavailable"}
        )
    
    if not user.is_active:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Account is deactivated"
        )
    
    # Create access token
    access_token_expires = timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = auth_manager.create_access_token(
        data={"sub": user.id, "email": user.email, "role": user.role},
        expires_delta=access_token_expires
    )
    
    return Token(
        access_token=access_token,
        token_type="bearer",
        expires_in=ACCESS_TOKEN_EXPIRE_MINUTES * 60,
        user=User(**user.dict())
    )

@router.get("/me", response_model=User)
async def get_current_user_info(current_user: dict = Depends(get_current_user)):
    """Get current user information"""
    user = await user_service.get_user_by_id(current_user["id"])
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found"
        )
    return user

@router.post("/logout")
async def logout(current_user: dict = Depends(get_current_user)):
    """User logout endpoint"""
    return {"message": "Successfully logged out"}
