from datetime import datetime, timezone
from typing import Optional
from fastapi import HTTPException, status
from core.auth import auth_manager
from models.user import UserCreate, UserInDB, User, UserLogin, UserRole
import uuid

# In-memory user store (replace with database in production)
users_db = {}

class UserService:
    @staticmethod
    async def create_user(user_data: UserCreate) -> User:
        # Check if user exists
        if any(u.email == user_data.email for u in users_db.values()):
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Email already registered"
            )
        
        # Create user
        user_id = str(uuid.uuid4())
        hashed_password = auth_manager.get_password_hash(user_data.password)
        
        user_in_db = UserInDB(
            id=user_id,
            email=user_data.email,
            username=user_data.username,
            full_name=user_data.full_name,
            phone_number=user_data.phone_number,
            role=user_data.role,
            organization=user_data.organization,
            location=user_data.location,
            hashed_password=hashed_password,
            created_at=datetime.now(timezone.utc)
        )
        
        users_db[user_id] = user_in_db
        
        return User(**user_in_db.model_dump())
    
    @staticmethod
    async def authenticate_user(login_data: UserLogin) -> Optional[UserInDB]:
        user = next((u for u in users_db.values() if u.email == login_data.email), None)
        if not user:
            return None
        
        if not auth_manager.verify_password(login_data.password, user.hashed_password):
            return None
        
        # Update last login
        user.last_login = datetime.now(timezone.utc)
        return user
    
    @staticmethod
    async def get_user_by_id(user_id: str) -> Optional[User]:
        user = users_db.get(user_id)
        return User(**user.model_dump()) if user else None
    
    @staticmethod
    async def get_user_by_email(email: str) -> Optional[User]:
        user = next((u for u in users_db.values() if u.email == email), None)
        return User(**user.model_dump()) if user else None

# Create default admin user
async def create_default_users():
    if not users_db:
        # Create admin user directly
        user_id = "admin-1"
        hashed_password = auth_manager.get_password_hash("admin123")
        
        admin_user = UserInDB(
            id=user_id,
            email="admin@srca.com",
            username="admin",
            full_name="SRCA Administrator",
            role=UserRole.ADMIN,
            organization="SRCA",
            hashed_password=hashed_password,
            created_at=datetime.now(timezone.utc)
        )
        
        users_db[user_id] = admin_user
        print(f"Created admin user: {admin_user.email}")

user_service = UserService()
