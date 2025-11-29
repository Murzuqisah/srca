"""AI Analytics and Vertex AI integration schema

Revision ID: 002
Create Date: 2024-01-01 01:00:00.000000
"""

from alembic import op
import sqlalchemy as sa
from sqlalchemy.dialects import postgresql

# revision identifiers
revision = '002'
down_revision = '001'
branch_labels = None
depends_on = None


def upgrade():
    # AI analysis results table
    op.create_table('ai_analysis',
        sa.Column('id', postgresql.UUID(as_uuid=True), nullable=False, default=sa.text('gen_random_uuid()')),
        sa.Column('location_id', postgresql.UUID(as_uuid=True), nullable=False),
        sa.Column('analysis_type', sa.String(50), nullable=False),
        sa.Column('input_data', sa.JSON(), nullable=False),
        sa.Column('analysis_result', sa.JSON(), nullable=False),
        sa.Column('recommendations', sa.JSON(), nullable=True),
        sa.Column('confidence_score', sa.Float(), nullable=True),
        sa.Column('model_version', sa.String(50), nullable=True),
        sa.Column('processing_time_ms', sa.Integer(), nullable=True),
        sa.Column('created_at', sa.DateTime(), nullable=False, default=sa.func.now()),
        sa.PrimaryKeyConstraint('id'),
        sa.ForeignKeyConstraint(['location_id'], ['locations.id'], ondelete='CASCADE')
    )
    op.create_index('idx_ai_analysis_location', 'ai_analysis', ['location_id'])
    op.create_index('idx_ai_analysis_type', 'ai_analysis', ['analysis_type'])
    op.create_index('idx_ai_analysis_created', 'ai_analysis', ['created_at'])

    # Network predictions table
    op.create_table('network_predictions',
        sa.Column('id', postgresql.UUID(as_uuid=True), nullable=False, default=sa.text('gen_random_uuid()')),
        sa.Column('location_id', postgresql.UUID(as_uuid=True), nullable=False),
        sa.Column('provider_id', postgresql.UUID(as_uuid=True), nullable=True),
        sa.Column('prediction_type', sa.String(50), nullable=False),
        sa.Column('predicted_quality', sa.Float(), nullable=True),
        sa.Column('predicted_outage_risk', sa.Float(), nullable=True),
        sa.Column('best_time_slots', sa.JSON(), nullable=True),
        sa.Column('weather_impact', sa.JSON(), nullable=True),
        sa.Column('congestion_forecast', sa.JSON(), nullable=True),
        sa.Column('valid_from', sa.DateTime(), nullable=False),
        sa.Column('valid_until', sa.DateTime(), nullable=False),
        sa.Column('accuracy_score', sa.Float(), nullable=True),
        sa.Column('created_at', sa.DateTime(), nullable=False, default=sa.func.now()),
        sa.PrimaryKeyConstraint('id'),
        sa.ForeignKeyConstraint(['location_id'], ['locations.id'], ondelete='CASCADE'),
        sa.ForeignKeyConstraint(['provider_id'], ['network_providers.id'], ondelete='SET NULL')
    )
    op.create_index('idx_predictions_location', 'network_predictions', ['location_id'])
    op.create_index('idx_predictions_valid', 'network_predictions', ['valid_from', 'valid_until'])

    # Infrastructure recommendations table
    op.create_table('infrastructure_recommendations',
        sa.Column('id', postgresql.UUID(as_uuid=True), nullable=False, default=sa.text('gen_random_uuid()')),
        sa.Column('location_id', postgresql.UUID(as_uuid=True), nullable=False),
        sa.Column('recommendation_type', sa.String(50), nullable=False),
        sa.Column('priority', sa.String(20), nullable=False, default='medium'),
        sa.Column('title', sa.String(255), nullable=False),
        sa.Column('description', sa.Text(), nullable=False),
        sa.Column('estimated_cost', sa.Float(), nullable=True),
        sa.Column('estimated_impact', sa.JSON(), nullable=True),
        sa.Column('implementation_timeline', sa.String(100), nullable=True),
        sa.Column('stakeholders', sa.JSON(), nullable=True),
        sa.Column('status', sa.String(20), nullable=False, default='proposed'),
        sa.Column('created_at', sa.DateTime(), nullable=False, default=sa.func.now()),
        sa.Column('updated_at', sa.DateTime(), nullable=False, default=sa.func.now()),
        sa.PrimaryKeyConstraint('id'),
        sa.ForeignKeyConstraint(['location_id'], ['locations.id'], ondelete='CASCADE')
    )
    op.create_index('idx_infra_recommendations_location', 'infrastructure_recommendations', ['location_id'])
    op.create_index('idx_infra_recommendations_priority', 'infrastructure_recommendations', ['priority'])

    # Analytics aggregations table
    op.create_table('analytics_aggregations',
        sa.Column('id', postgresql.UUID(as_uuid=True), nullable=False, default=sa.text('gen_random_uuid()')),
        sa.Column('location_id', postgresql.UUID(as_uuid=True), nullable=True),
        sa.Column('aggregation_type', sa.String(50), nullable=False),
        sa.Column('time_period', sa.String(20), nullable=False),
        sa.Column('period_start', sa.DateTime(), nullable=False),
        sa.Column('period_end', sa.DateTime(), nullable=False),
        sa.Column('metrics', sa.JSON(), nullable=False),
        sa.Column('trends', sa.JSON(), nullable=True),
        sa.Column('insights', sa.JSON(), nullable=True),
        sa.Column('created_at', sa.DateTime(), nullable=False, default=sa.func.now()),
        sa.PrimaryKeyConstraint('id'),
        sa.ForeignKeyConstraint(['location_id'], ['locations.id'], ondelete='CASCADE')
    )
    op.create_index('idx_analytics_location', 'analytics_aggregations', ['location_id'])
    op.create_index('idx_analytics_period', 'analytics_aggregations', ['period_start', 'period_end'])
    op.create_index('idx_analytics_type', 'analytics_aggregations', ['aggregation_type'])

    # User preferences table
    op.create_table('user_preferences',
        sa.Column('id', postgresql.UUID(as_uuid=True), nullable=False, default=sa.text('gen_random_uuid()')),
        sa.Column('user_id', postgresql.UUID(as_uuid=True), nullable=False),
        sa.Column('notification_settings', sa.JSON(), nullable=True),
        sa.Column('dashboard_config', sa.JSON(), nullable=True),
        sa.Column('alert_thresholds', sa.JSON(), nullable=True),
        sa.Column('preferred_locations', sa.JSON(), nullable=True),
        sa.Column('language', sa.String(10), nullable=False, default='en'),
        sa.Column('timezone', sa.String(50), nullable=False, default='Africa/Nairobi'),
        sa.Column('created_at', sa.DateTime(), nullable=False, default=sa.func.now()),
        sa.Column('updated_at', sa.DateTime(), nullable=False, default=sa.func.now()),
        sa.PrimaryKeyConstraint('id'),
        sa.ForeignKeyConstraint(['user_id'], ['users.id'], ondelete='CASCADE'),
        sa.UniqueConstraint('user_id')
    )


def downgrade():
    op.drop_table('user_preferences')
    op.drop_table('analytics_aggregations')
    op.drop_table('infrastructure_recommendations')
    op.drop_table('network_predictions')
    op.drop_table('ai_analysis')