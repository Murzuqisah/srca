#!/usr/bin/env python3
import asyncio
import os
from dotenv import load_dotenv

from models.database import Base
from sqlalchemy.ext.asyncio import create_async_engine

load_dotenv()

DATABASE_URL = os.getenv(
    "DATABASE_URL",
    "postgresql+asyncpg://postgres:password@localhost:5432/srca_db"
)


async def init_database():
    engine = create_async_engine(DATABASE_URL)
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    await engine.dispose()
    print("Database tables created successfully")


if __name__ == "__main__":
    asyncio.run(init_database())
