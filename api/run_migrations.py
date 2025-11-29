#!/usr/bin/env python3
"""
Simple migration runner for SRCA platform
Run database migrations and seed data
"""

import asyncio
import sys
from pathlib import Path

# Add the current directory to Python path
sys.path.append(str(Path(__file__).parent))

from migrations.migrate import MigrationRunner
from migrations.seed_data import DataSeeder
from core.config import get_settings

async def main():
    """Run migrations and seed data"""
    settings = get_settings()
    
    print("🚀 SRCA Database Setup")
    print("=" * 50)
    
    # Initialize migration runner
    runner = MigrationRunner(settings.database_url)
    
    try:
        print("📊 Checking migration status...")
        await runner.status()
        
        print("\n⬆️ Running migrations...")
        await runner.migrate_up()
        
        print("\n🌱 Seeding sample data...")
        seeder = DataSeeder(settings.database_url)
        await seeder.seed_all()
        await seeder.close()
        
        print("\n✅ Database setup completed successfully!")
        print("\nYou can now:")
        print("- Start the API server: python main.py")
        print("- Access the web app: http://localhost:3000")
        print("- Login with: admin / admin123")
        
    except Exception as e:
        print(f"❌ Error during setup: {e}")
        sys.exit(1)
    finally:
        await runner.close()

if __name__ == "__main__":
    asyncio.run(main())