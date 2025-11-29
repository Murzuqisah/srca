"""Infrastructure and network tower data schema

Revision ID: 003
Create Date: 2024-01-01 02:00:00.000000
"""

from alembic import op
import sqlalchemy as sa
from sqlalchemy.dialects import postgresql

# revision identifiers
revision = '003'
down_revision = '002'
branch_labels = None
depends_on = None


def upgrade():
    # Network towers table
    op.create_table('network_towers',
        sa.Column('id', postgresql.UUID(as_uuid=True), nullable=False, default=sa.text('gen_random_uuid()')),
        sa.Column('tower_id', sa.String(100), nullable=False),
        sa.Column('provider_id', postgresql.UUID(as_uuid=True), nullable=False),
        sa.Column('latitude', sa.Float(), nullable=False),
        sa.Column('longitude', sa.Float(), nullable=False),
        sa.Column('elevation', sa.Float(), nullable=True),
        sa.Column('tower_type', sa.String(50), nullable=True),
        sa.Column('technologies', sa.JSON(), nullable=True),
        sa.Column('coverage_radius', sa.Float(), nullable=True),
        sa.Column('power_source', sa.String(50), nullable=True),
        sa.Column('backup_power', sa.Boolean(), nullable=False, default=False),
        sa.Column('maintenance_status', sa.String(20), nullable=False, default='operational'),
        sa.Column('last_maintenance', sa.DateTime(), nullable=True),
        sa.Column('installation_date', sa.DateTime(), nullable=True),
        sa.Column('is_active', sa.Boolean(), nullable=False, default=True),
        sa.Column('created_at', sa.DateTime(), nullable=False, default=sa.func.now()),
        sa.Column('updated_at', sa.DateTime(), nullable=False, default=sa.func.now()),
        sa.PrimaryKeyConstraint('id'),
        sa.ForeignKeyConstraint(['provider_id'], ['network_providers.id'], ondelete='CASCADE'),
        sa.UniqueConstraint('tower_id', 'provider_id')
    )
    op.create_index('idx_towers_coords', 'network_towers', ['latitude', 'longitude'])
    op.create_index('idx_towers_provider', 'network_towers', ['provider_id'])
    op.create_index('idx_towers_status', 'network_towers', ['maintenance_status'])

    # Coverage zones table
    op.create_table('coverage_zones',
        sa.Column('id', postgresql.UUID(as_uuid=True), nullable=False, default=sa.text('gen_random_uuid()')),
        sa.Column('zone_name', sa.String(255), nullable=False),
        sa.Column('provider_id', postgresql.UUID(as_uuid=True), nullable=False),
        sa.Column('network_type', sa.String(10), nullable=False),
        sa.Column('coverage_polygon', sa.JSON(), nullable=False),
        sa.Column('signal_strength_map', sa.JSON(), nullable=True),
        sa.Column('population_covered', sa.Integer(), nullable=True),
        sa.Column('quality_metrics', sa.JSON(), nullable=True),
        sa.Column('last_updated', sa.DateTime(), nullable=False, default=sa.func.now()),
        sa.Column('created_at', sa.DateTime(), nullable=False, default=sa.func.now()),
        sa.PrimaryKeyConstraint('id'),
        sa.ForeignKeyConstraint(['provider_id'], ['network_providers.id'], ondelete='CASCADE')
    )
    op.create_index('idx_coverage_provider', 'coverage_zones', ['provider_id'])
    op.create_index('idx_coverage_network_type', 'coverage_zones', ['network_type'])

    # Infrastructure issues table
    op.create_table('infrastructure_issues',
        sa.Column('id', postgresql.UUID(as_uuid=True), nullable=False, default=sa.text('gen_random_uuid()')),
        sa.Column('tower_id', postgresql.UUID(as_uuid=True), nullable=True),
        sa.Column('location_id', postgresql.UUID(as_uuid=True), nullable=True),
        sa.Column('issue_type', sa.String(50), nullable=False),
        sa.Column('severity', sa.String(20), nullable=False, default='medium'),
        sa.Column('description', sa.Text(), nullable=False),
        sa.Column('impact_radius', sa.Float(), nullable=True),
        sa.Column('affected_services', sa.JSON(), nullable=True),
        sa.Column('estimated_users_affected', sa.Integer(), nullable=True),
        sa.Column('status', sa.String(20), nullable=False, default='reported'),
        sa.Column('reported_by', postgresql.UUID(as_uuid=True), nullable=True),
        sa.Column('assigned_to', sa.String(255), nullable=True),
        sa.Column('reported_at', sa.DateTime(), nullable=False, default=sa.func.now()),
        sa.Column('acknowledged_at', sa.DateTime(), nullable=True),
        sa.Column('resolved_at', sa.DateTime(), nullable=True),
        sa.Column('resolution_notes', sa.Text(), nullable=True),
        sa.PrimaryKeyConstraint('id'),
        sa.ForeignKeyConstraint(['tower_id'], ['network_towers.id'], ondelete='SET NULL'),
        sa.ForeignKeyConstraint(['location_id'], ['locations.id'], ondelete='SET NULL'),
        sa.ForeignKeyConstraint(['reported_by'], ['users.id'], ondelete='SET NULL')
    )
    op.create_index('idx_infra_issues_tower', 'infrastructure_issues', ['tower_id'])
    op.create_index('idx_infra_issues_status', 'infrastructure_issues', ['status'])
    op.create_index('idx_infra_issues_severity', 'infrastructure_issues', ['severity'])

    # Weather data table
    op.create_table('weather_data',
        sa.Column('id', postgresql.UUID(as_uuid=True), nullable=False, default=sa.text('gen_random_uuid()')),
        sa.Column('location_id', postgresql.UUID(as_uuid=True), nullable=False),
        sa.Column('temperature', sa.Float(), nullable=True),
        sa.Column('humidity', sa.Float(), nullable=True),
        sa.Column('precipitation', sa.Float(), nullable=True),
        sa.Column('wind_speed', sa.Float(), nullable=True),
        sa.Column('weather_condition', sa.String(50), nullable=True),
        sa.Column('visibility', sa.Float(), nullable=True),
        sa.Column('atmospheric_pressure', sa.Float(), nullable=True),
        sa.Column('recorded_at', sa.DateTime(), nullable=False),
        sa.Column('source', sa.String(50), nullable=False, default='api'),
        sa.Column('created_at', sa.DateTime(), nullable=False, default=sa.func.now()),
        sa.PrimaryKeyConstraint('id'),
        sa.ForeignKeyConstraint(['location_id'], ['locations.id'], ondelete='CASCADE')
    )
    op.create_index('idx_weather_location', 'weather_data', ['location_id'])
    op.create_index('idx_weather_recorded', 'weather_data', ['recorded_at'])

    # Network performance metrics table
    op.create_table('network_performance_metrics',
        sa.Column('id', postgresql.UUID(as_uuid=True), nullable=False, default=sa.text('gen_random_uuid()')),
        sa.Column('location_id', postgresql.UUID(as_uuid=True), nullable=False),
        sa.Column('provider_id', postgresql.UUID(as_uuid=True), nullable=False),
        sa.Column('metric_type', sa.String(50), nullable=False),
        sa.Column('value', sa.Float(), nullable=False),
        sa.Column('unit', sa.String(20), nullable=False),
        sa.Column('measurement_method', sa.String(50), nullable=True),
        sa.Column('sample_size', sa.Integer(), nullable=True),
        sa.Column('confidence_interval', sa.JSON(), nullable=True),
        sa.Column('measured_at', sa.DateTime(), nullable=False),
        sa.Column('created_at', sa.DateTime(), nullable=False, default=sa.func.now()),
        sa.PrimaryKeyConstraint('id'),
        sa.ForeignKeyConstraint(['location_id'], ['locations.id'], ondelete='CASCADE'),
        sa.ForeignKeyConstraint(['provider_id'], ['network_providers.id'], ondelete='CASCADE')
    )
    op.create_index('idx_perf_metrics_location', 'network_performance_metrics', ['location_id'])
    op.create_index('idx_perf_metrics_provider', 'network_performance_metrics', ['provider_id'])
    op.create_index('idx_perf_metrics_type', 'network_performance_metrics', ['metric_type'])
    op.create_index('idx_perf_metrics_measured', 'network_performance_metrics', ['measured_at'])


def downgrade():
    op.drop_table('network_performance_metrics')
    op.drop_table('weather_data')
    op.drop_table('infrastructure_issues')
    op.drop_table('coverage_zones')
    op.drop_table('network_towers')