# SRCA - Smart Rural Connectivity Assist

> AI-powered connectivity mapping and optimization for rural African communities

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Python 3.11+](https://img.shields.io/badge/python-3.11+-blue.svg)](https://www.python.org/downloads/)
[![Node.js 18+](https://img.shields.io/badge/node-18+-green.svg)](https://nodejs.org/)

## 🌍 Overview

SRCA provides real-time network analysis, USSD reporting (*123*1#), SMS alerts, and AI-powered recommendations using Vertex AI to help improve connectivity across rural Africa.

## ⚡ Quick Start

### One-Command Setup

```bash
git clone <repository-url>
cd smart-rural-connectivity-assist
cp .env.example .env
# Edit .env with your API keys
./scripts/dev.sh
```

### Manual Setup

```bash
# Backend
cd api
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt

# Run migrations and seed data
python run_migrations.py

# Start API server
python main.py

# Frontend (new terminal)
cd web
npm install
npm run dev
```

### Access Points

- **Web App**: <http://localhost:3000>
- **API**: <http://localhost:8000>
- **API Docs**: <http://localhost:8000/docs>
- **USSD**: *123*1#

## 🎯 Key Features

- **🗺️ Interactive Maps**: Real-time coverage visualization
- **🤖 AI Analysis**: Vertex AI-powered insights
- **📱 USSD Integration**: Works on any phone (*123*1#)
- **💬 SMS Alerts**: Africa's Talking API integration
- **👥 Multi-User**: Government, NGO, Community, School dashboards
- **📊 Analytics**: Comprehensive reporting and trends

## 🗄️ Database Schema

The platform uses a comprehensive PostgreSQL schema with the following key tables:

### Core Tables

- **users**: User accounts with role-based access
- **locations**: Geographic locations with coordinates
- **network_providers**: Telecom operators (Safaricom, Airtel, etc.)
- **connectivity_data**: Network performance measurements
- **ussd_reports**: Community reports via USSD (*123*1#)
- **alerts**: System-generated connectivity alerts
- **sms_notifications**: SMS delivery tracking

### AI & Analytics

- **ai_analysis**: Vertex AI analysis results
- **network_predictions**: AI-powered network forecasts
- **infrastructure_recommendations**: AI-generated upgrade suggestions
- **analytics_aggregations**: Pre-computed metrics and trends

### Infrastructure

- **network_towers**: Cell tower locations and specifications
- **coverage_zones**: Network coverage polygons
- **infrastructure_issues**: Tower and equipment problems
- **weather_data**: Weather impact on connectivity

### System Monitoring

- **audit_logs**: User activity tracking
- **system_health_metrics**: Platform performance monitoring
- **api_usage_stats**: API endpoint usage analytics
- **error_logs**: System error tracking
- **background_jobs**: Async task management

## 🚀 Database Migrations

### Running Migrations

```bash
# Run all migrations and seed data
cd api
python run_migrations.py

# Or run migrations manually
python migrations/migrate.py up

# Check migration status
python migrations/migrate.py status

# Rollback to specific version
python migrations/migrate.py down --target 002
```

### Seeding Data

```bash
# Seed all sample data
python migrations/seed_data.py

# Seed specific data types
python migrations/seed_data.py --locations
python migrations/seed_data.py --connectivity 1000
python migrations/seed_data.py --admin
```

### Sample Data Included

- **10 Kenyan locations** (Kibera, Mathare, Mukuru, etc.)
- **4 network providers** (Safaricom, Airtel, Telkom, Faiba)
- **500+ connectivity measurements**
- **100+ USSD reports**
- **50+ alerts and notifications**
- **Admin user** (username: admin, password: admin123)

## 🏗️ Architecture

```
smart-rural-connectivity-assist/
├── api/                    # FastAPI backend
│   ├── migrations/         # Database migrations
│   │   ├── 001_initial_schema.py
│   │   ├── 002_ai_analytics_schema.py
│   │   ├── 003_infrastructure_data.py
│   │   ├── 004_audit_logs.py
│   │   ├── migrate.py      # Migration runner
│   │   └── seed_data.py    # Sample data seeder
│   ├── models/            # SQLAlchemy models
│   ├── routes/            # API endpoints
│   ├── services/          # Business logic
│   └── run_migrations.py  # Easy setup script
├── web/                   # Next.js frontend
├── docs/                  # Documentation
└── scripts/               # Utility scripts
```

## 📚 Documentation

- **[User Guide](docs/USER_GUIDE.md)** - For all user types
- **[Developer Guide](docs/DEVELOPER.md)** - Setup and development
- **[API Documentation](docs/API.md)** - API reference
- **[Deployment Guide](docs/DEPLOYMENT.md)** - Production deployment

## 🚀 Technology Stack

### Backend

- **FastAPI** - Modern Python web framework
- **PostgreSQL** - Primary database with UUID primary keys
- **SQLAlchemy** - ORM with async support
- **Alembic** - Database migration management
- **Vertex AI** - Google's AI platform
- **Africa's Talking** - SMS/USSD services

### Frontend

- **Next.js 15** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Leaflet** - Interactive maps

## 🔧 Development

### Database Management

```bash
# Create new migration
python migrations/migrate.py create --name "add_new_feature"

# Apply migrations
python migrations/migrate.py up

# Rollback migrations
python migrations/migrate.py down --target 001

# Reset database (careful!)
python migrations/migrate.py down --target 000
python migrations/migrate.py up
```

### Adding Sample Data

```bash
# Add more connectivity data
python migrations/seed_data.py --connectivity 2000

# Add more locations
python migrations/seed_data.py --locations

# Create test users
python migrations/seed_data.py --admin
```

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Run migrations: `python run_migrations.py`
4. Make your changes
5. Test thoroughly
6. Commit changes (`git commit -m 'Add amazing feature'`)
7. Push to branch (`git push origin feature/amazing-feature`)
8. Open Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

- **Issues**: [GitHub Issues](https://github.com/your-repo/issues)
- **Email**: <support@srca.com>
- **USSD**: *123*1#
- **Documentation**: [docs/](docs/)

## 🌟 Acknowledgments

Built for African rural communities with ❤️

- **Africa's Talking** - SMS/USSD services
- **Google Vertex AI** - AI/ML capabilities
- **OpenStreetMap** - Mapping data
