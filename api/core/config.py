import json
import os
from typing import List

from pydantic import ConfigDict, field_validator
from pydantic_settings import BaseSettings


DEFAULT_ALLOWED_ORIGINS = [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
    "http://localhost:3001",
    "http://127.0.0.1:3001",
    "http://localhost:8000",
    "http://127.0.0.1:8000",
    "https://srca-web.vercel.app",
    "https://*.vercel.app",
]

ENV_FILE = os.getenv("ENV_FILE")
DEFAULT_ENV_FILE = ".env" if os.path.exists(".env") else None


class Settings(BaseSettings):
    # API Settings
    API_V1_STR: str = "/api/v1"
    PROJECT_NAME: str = "Smart Rural Connectivity Assist"

    # Security
    SECRET_KEY: str = os.getenv("SECRET_KEY", "your-secret-key-here")
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30

    # Database
    DATABASE_URL: str = os.getenv(
        "DATABASE_URL", "postgresql+asyncpg://postgres:password@localhost:5432/srca_db"
    )

    # External APIs
    GEMINI_API_KEY: str = os.getenv("GEMINI_API_KEY", "")
    AT_USERNAME: str = os.getenv("AT_USERNAME", "sandbox")
    AT_API_KEY: str = os.getenv("AT_API_KEY", "")

    # CORS
    ALLOWED_ORIGINS: List[str] = DEFAULT_ALLOWED_ORIGINS

    # Rate Limiting
    RATE_LIMIT_PER_MINUTE: int = 60

    # Redis
    REDIS_HOST: str = os.getenv("REDIS_HOST", "localhost")
    REDIS_PORT: int = int(os.getenv("REDIS_PORT", "6379"))
    REDIS_DB: int = int(os.getenv("REDIS_DB", "0"))

    # OAuth
    GOOGLE_CLIENT_ID: str = os.getenv("GOOGLE_CLIENT_ID", "")
    GOOGLE_CLIENT_SECRET: str = os.getenv("GOOGLE_CLIENT_SECRET", "")
    GITHUB_CLIENT_ID: str = os.getenv("GITHUB_CLIENT_ID", "")
    GITHUB_CLIENT_SECRET: str = os.getenv("GITHUB_CLIENT_SECRET", "")

    @field_validator("ALLOWED_ORIGINS", mode="before")
    @classmethod
    def parse_allowed_origins(cls, value):
        if value is None or value == "":
            return DEFAULT_ALLOWED_ORIGINS

        if isinstance(value, str):
            trimmed = value.strip()
            if trimmed.startswith("["):
                try:
                    return json.loads(trimmed)
                except json.JSONDecodeError:
                    return DEFAULT_ALLOWED_ORIGINS
            return [origin.strip() for origin in trimmed.split(",") if origin.strip()]

        return value

    model_config = ConfigDict(
        env_file=ENV_FILE or DEFAULT_ENV_FILE,
        env_file_encoding="utf-8",
    )


try:
    settings = Settings()
except Exception:
    # If environment contains malformed JSON for list fields (e.g. ALLOWED_ORIGINS=""),
    # fall back by clearing the problematic env var and recreating Settings with defaults.
    os.environ.pop("ALLOWED_ORIGINS", None)
    settings = Settings()
