#!/usr/bin/env python3
"""Database migration runner for SRCA platform"""

import asyncio
import importlib
import os
import sys
from datetime import datetime
from pathlib import Path
from typing import List, Optional

from sqlalchemy import text
from sqlalchemy.ext.asyncio import create_async_engine

# Add the parent directory to the path so we can import from api
sys.path.append(str(Path(__file__).parent.parent))

from core.config import get_settings

settings = get_settings()

# Migration tracking table
MIGRATION_TABLE_SQL = """
CREATE TABLE IF NOT EXISTS schema_migrations (
    version VARCHAR(10) PRIMARY KEY,
    applied_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    description TEXT
);
"""

class MigrationRunner:
    def __init__(self, database_url: str):
        self.engine = create_async_engine(database_url)
        self.migrations_dir = Path(__file__).parent
        
    async def init_migration_table(self):
        """Initialize the migration tracking table"""
        async with self.engine.begin() as conn:
            await conn.execute(text(MIGRATION_TABLE_SQL))
    
    async def get_applied_migrations(self) -> List[str]:
        """Get list of applied migration versions"""
        async with self.engine.begin() as conn:
            result = await conn.execute(
                text("SELECT version FROM schema_migrations ORDER BY version")
            )
            return [row[0] for row in result.fetchall()]
    
    async def record_migration(self, version: str, description: str):
        """Record a migration as applied"""
        async with self.engine.begin() as conn:
            await conn.execute(
                text("INSERT INTO schema_migrations (version, description) VALUES (:version, :description)"),
                {"version": version, "description": description}
            )
    
    async def remove_migration_record(self, version: str):
        """Remove a migration record (for rollback)"""
        async with self.engine.begin() as conn:
            await conn.execute(
                text("DELETE FROM schema_migrations WHERE version = :version"),
                {"version": version}
            )
    
    def get_available_migrations(self) -> List[tuple]:
        """Get list of available migration files"""
        migrations = []
        for file in sorted(self.migrations_dir.glob("*.py")):
            if file.name.startswith("00") and file.name != "migrate.py":
                # Extract version from filename (e.g., "001_initial_schema.py" -> "001")
                version = file.name.split("_")[0]
                migrations.append((version, file))
        return migrations
    
    async def run_migration(self, version: str, file_path: Path, direction: str = "upgrade"):
        """Run a single migration"""
        print(f"Running migration {version} ({direction})...")
        
        # Import the migration module
        spec = importlib.util.spec_from_file_location(f"migration_{version}", file_path)
        module = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(module)
        
        # Get the migration function
        migration_func = getattr(module, direction)
        
        # Create alembic-like op object for running raw SQL
        class Op:
            def __init__(self, connection):
                self.connection = connection
            
            def create_table(self, table_name, *columns, **kwargs):
                # Build CREATE TABLE statement
                column_defs = []
                constraints = []
                
                for col in columns:
                    if hasattr(col, 'name'):
                        column_defs.append(str(col))
                    elif isinstance(col, str):
                        if col.startswith('sa.PrimaryKeyConstraint'):
                            constraints.append(col.replace('sa.PrimaryKeyConstraint', 'PRIMARY KEY'))
                        elif col.startswith('sa.ForeignKeyConstraint'):
                            constraints.append(col.replace('sa.ForeignKeyConstraint', 'FOREIGN KEY'))
                        elif col.startswith('sa.UniqueConstraint'):
                            constraints.append(col.replace('sa.UniqueConstraint', 'UNIQUE'))
                
                # This is a simplified implementation - in production, use Alembic
                print(f"Would create table {table_name} with {len(column_defs)} columns")
            
            def create_index(self, index_name, table_name, columns):
                print(f"Would create index {index_name} on {table_name}")
            
            def drop_table(self, table_name):
                print(f"Would drop table {table_name}")
        
        # Run the migration with a mock op object
        async with self.engine.begin() as conn:
            op = Op(conn)
            
            # For this demo, we'll execute the raw SQL instead of using the migration functions
            # In production, you'd want to use proper Alembic integration
            if direction == "upgrade":
                await self.execute_migration_sql(conn, version, "upgrade")
            else:
                await self.execute_migration_sql(conn, version, "downgrade")
    
    async def execute_migration_sql(self, conn, version: str, direction: str):
        """Execute the actual SQL for migrations"""
        # This is where you'd implement the actual SQL execution
        # For now, we'll just print what would be executed
        print(f"Executing {direction} SQL for migration {version}")
        
        if version == "001" and direction == "upgrade":
            # Execute the initial schema creation
            await self.create_initial_schema(conn)
        elif version == "002" and direction == "upgrade":
            await self.create_ai_analytics_schema(conn)
        elif version == "003" and direction == "upgrade":
            await self.create_infrastructure_schema(conn)
        elif version == "004" and direction == "upgrade":
            await self.create_audit_schema(conn)
    
    async def create_initial_schema(self, conn):
        """Create initial schema tables"""
        tables = [
            """CREATE TABLE IF NOT EXISTS users (
                id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
                username VARCHAR(50) UNIQUE NOT NULL,
                email VARCHAR(255) UNIQUE NOT NULL,
                phone_number VARCHAR(20) UNIQUE,
                password_hash VARCHAR(255),
                role VARCHAR(20) DEFAULT 'community',
                is_active BOOLEAN DEFAULT true,
                is_verified BOOLEAN DEFAULT false,
                oauth_provider VARCHAR(20),
                oauth_id VARCHAR(255),
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )""",
            
            """CREATE TABLE IF NOT EXISTS locations (
                id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
                name VARCHAR(255) NOT NULL,
                latitude FLOAT NOT NULL,
                longitude FLOAT NOT NULL,
                population INTEGER DEFAULT 0,
                region VARCHAR(100),
                country VARCHAR(100) DEFAULT 'Kenya',
                elevation FLOAT,
                terrain_type VARCHAR(50),
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )""",
            
            """CREATE TABLE IF NOT EXISTS network_providers (
                id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
                name VARCHAR(100) NOT NULL,
                country VARCHAR(100) NOT NULL,
                network_types JSON,
                coverage_areas JSON,
                is_active BOOLEAN DEFAULT true,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                UNIQUE(name, country)
            )""",
            
            """CREATE TABLE IF NOT EXISTS connectivity_data (
                id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
                location_id UUID REFERENCES locations(id) ON DELETE CASCADE,
                provider_id UUID REFERENCES network_providers(id) ON DELETE SET NULL,
                signal_strength VARCHAR(50),
                network_type VARCHAR(10),
                download_speed FLOAT,
                upload_speed FLOAT,
                latency FLOAT,
                provider VARCHAR(100),
                quality_score FLOAT DEFAULT 0.0,
                timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                weather_condition VARCHAR(50),
                time_of_day VARCHAR(20),
                user_reported BOOLEAN DEFAULT false
            )""",
            
            """CREATE TABLE IF NOT EXISTS ussd_reports (
                id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
                phone_number VARCHAR(20),
                session_id VARCHAR(100),
                issue_type VARCHAR(100),
                location_id UUID REFERENCES locations(id) ON DELETE SET NULL,
                description TEXT,
                severity VARCHAR(20) DEFAULT 'medium',
                status VARCHAR(20) DEFAULT 'new',
                source VARCHAR(20) DEFAULT 'ussd',
                reported_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                resolved_at TIMESTAMP,
                metadata JSON
            )""",
            
            """CREATE TABLE IF NOT EXISTS alerts (
                id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
                location_id UUID REFERENCES locations(id) ON DELETE CASCADE,
                alert_type VARCHAR(50) NOT NULL,
                title VARCHAR(255) NOT NULL,
                message TEXT NOT NULL,
                severity VARCHAR(20) DEFAULT 'medium',
                is_active BOOLEAN DEFAULT true,
                affected_providers JSON,
                estimated_resolution TIMESTAMP,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                resolved_at TIMESTAMP,
                created_by UUID REFERENCES users(id) ON DELETE SET NULL
            )""",
            
            """CREATE TABLE IF NOT EXISTS sms_notifications (
                id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
                phone_number VARCHAR(20) NOT NULL,
                message TEXT NOT NULL,
                alert_id UUID REFERENCES alerts(id) ON DELETE SET NULL,
                status VARCHAR(20) DEFAULT 'pending',
                provider_response JSON,
                sent_at TIMESTAMP,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                retry_count INTEGER DEFAULT 0
            )"""
        ]
        
        for table_sql in tables:
            await conn.execute(text(table_sql))
        
        # Create indexes
        indexes = [
            "CREATE INDEX IF NOT EXISTS idx_users_email ON users(email)",
            "CREATE INDEX IF NOT EXISTS idx_users_phone ON users(phone_number)",
            "CREATE INDEX IF NOT EXISTS idx_locations_coords ON locations(latitude, longitude)",
            "CREATE INDEX IF NOT EXISTS idx_connectivity_location ON connectivity_data(location_id)",
            "CREATE INDEX IF NOT EXISTS idx_connectivity_timestamp ON connectivity_data(timestamp)",
            "CREATE INDEX IF NOT EXISTS idx_ussd_phone ON ussd_reports(phone_number)",
            "CREATE INDEX IF NOT EXISTS idx_alerts_location ON alerts(location_id)",
            "CREATE INDEX IF NOT EXISTS idx_sms_phone ON sms_notifications(phone_number)"
        ]
        
        for index_sql in indexes:
            await conn.execute(text(index_sql))
    
    async def create_ai_analytics_schema(self, conn):
        """Create AI analytics tables"""
        # Implementation for AI analytics tables
        pass
    
    async def create_infrastructure_schema(self, conn):
        """Create infrastructure tables"""
        # Implementation for infrastructure tables
        pass
    
    async def create_audit_schema(self, conn):
        """Create audit tables"""
        # Implementation for audit tables
        pass
    
    async def migrate_up(self, target_version: Optional[str] = None):
        """Run migrations up to target version"""
        await self.init_migration_table()
        applied = await self.get_applied_migrations()
        available = self.get_available_migrations()
        
        for version, file_path in available:
            if version in applied:
                continue
            
            if target_version and version > target_version:
                break
            
            await self.run_migration(version, file_path, "upgrade")
            
            # Get description from migration file
            description = f"Migration {version}"
            await self.record_migration(version, description)
            
            print(f"✅ Applied migration {version}")
    
    async def migrate_down(self, target_version: str):
        """Rollback migrations to target version"""
        applied = await self.get_applied_migrations()
        available = dict(self.get_available_migrations())
        
        # Rollback in reverse order
        for version in reversed(applied):
            if version <= target_version:
                break
            
            if version in available:
                await self.run_migration(version, available[version], "downgrade")
                await self.remove_migration_record(version)
                print(f"⬇️ Rolled back migration {version}")
    
    async def status(self):
        """Show migration status"""
        await self.init_migration_table()
        applied = await self.get_applied_migrations()
        available = [v for v, _ in self.get_available_migrations()]
        
        print("Migration Status:")
        print("================")
        
        for version in available:
            status = "✅ Applied" if version in applied else "⏳ Pending"
            print(f"{version}: {status}")
    
    async def close(self):
        """Close database connection"""
        await self.engine.dispose()


async def main():
    """Main migration runner"""
    import argparse
    
    parser = argparse.ArgumentParser(description="SRCA Database Migration Runner")
    parser.add_argument("command", choices=["up", "down", "status"], help="Migration command")
    parser.add_argument("--target", help="Target migration version")
    parser.add_argument("--database-url", help="Database URL", default=settings.database_url)
    
    args = parser.parse_args()
    
    runner = MigrationRunner(args.database_url)
    
    try:
        if args.command == "up":
            await runner.migrate_up(args.target)
        elif args.command == "down":
            if not args.target:
                print("Target version required for rollback")
                return
            await runner.migrate_down(args.target)
        elif args.command == "status":
            await runner.status()
    finally:
        await runner.close()


if __name__ == "__main__":
    asyncio.run(main())