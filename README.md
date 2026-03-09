# SRCA - Smart Rural Connectivity Assist

> AI-powered connectivity mapping and optimization for rural African communities

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Python 3.11+](https://img.shields.io/badge/python-3.11+-blue.svg)](https://www.python.org/downloads/)
[![Node.js 18+](https://img.shields.io/badge/node-18+-green.svg)](https://nodejs.org/)

## Overview

SRCA provides real-time network analysis, USSD reporting (*123*1#), SMS alerts, and AI-powered recommendations using Vertex AI to help improve connectivity across rural Africa.

## Quick Start

### Development
```bash
npm run dev
```

### Production
```bash
npm run build
npm start
```

### Access Points
- **Web App**: http://localhost:3000
- **Modern Dashboard**: http://localhost:3000/dashboard/modern
- **API**: http://localhost:8000
- **API Docs**: http://localhost:8000/docs
- **USSD**: *123*1#

## NPM Commands

```bash
npm run dev          # Start both API and web in development
npm start            # Start both in production
npm run build        # Build web application
npm test             # Run all tests
npm run lint         # Lint frontend code
npm run lint:fix     # Auto-fix linting issues
npm run setup        # Install all dependencies
npm run clean        # Clean build artifacts
```

## Key Features

- **Interactive Maps**: Real-time coverage visualization
- **AI Analysis**: Vertex AI-powered insights
- **USSD Integration**: Works on any phone (*123*1#)
- **SMS Alerts**: Africa's Talking API integration
- **Multi-User**: Government, NGO, Community, School dashboards
- **Analytics**: Comprehensive reporting and trends
- **Modern UI**: Environmental monitoring-inspired design

## Setup

### 1. Install Dependencies
```bash
npm run setup
```

### 2. Configure Environment
```bash
cp .env.example .env
# Edit .env with your API keys
```

Required variables:
- `SECRET_KEY` - Generate: `openssl rand -hex 32`
- `GEMINI_API_KEY` - From Google AI Studio
- `AT_API_KEY` - From Africa's Talking

### 3. Start Services
```bash
npm run dev
```

## New UI Components

### MetricCard
```tsx
import { MetricCard } from '@/components/ui/metric-card';
import { Radio } from 'lucide-react';

<MetricCard
  title="Network Coverage"
  value="72%"
  change={5.2}
  trend="up"
  icon={Radio}
  color="blue"
/>
```

### StatusIndicator
```tsx
import { StatusIndicator } from '@/components/ui/status-indicator';

<StatusIndicator status="online" label="System Online" />
```

### DataChart
```tsx
import { DataChart } from '@/components/ui/data-chart';

<DataChart title="Coverage Trend" subtitle="24-hour data">
  {/* Your chart component */}
</DataChart>
```

## Architecture

```
srca/
├── api/                    # FastAPI backend
│   ├── core/              # Auth, config, middleware
│   ├── models/            # Database models
│   ├── routes/            # API endpoints
│   ├── services/          # Business logic
│   └── tests/             # API tests
├── web/                    # Next.js frontend
│   ├── src/
│   │   ├── app/           # Pages and routes
│   │   ├── components/    # React components
│   │   │   └── ui/        # Modern UI components
│   │   └── hooks/         # Custom hooks
│   └── tests/             # Frontend tests
├── docs/                   # Documentation
├── package.json           # Root npm scripts
└── .env.example           # Environment template
```

## Documentation

- **[Error Analysis](docs/ERROR_ANALYSIS_AND_FIX_PLAN.md)** - Complete error breakdown
- **[Implementation Guide](docs/IMPLEMENTATION_GUIDE.md)** - Step-by-step setup
- **[Fix Summary](docs/FIX_SUMMARY.md)** - What was fixed
- **[Project Status](docs/PROJECT_STATUS.md)** - Current status
- **[API Documentation](docs/API.md)** - API reference
- **[User Guide](docs/USER_GUIDE.md)** - For all user types
- **[Developer Guide](docs/DEVELOPER.md)** - Development setup
- **[Deployment Guide](docs/DEPLOYMENT.md)** - Production deployment

## Technology Stack

### Backend
- **FastAPI** - Modern Python web framework
- **PostgreSQL** - Primary database
- **Vertex AI** - Google's AI platform
- **Africa's Talking** - SMS/USSD services

### Frontend
- **Next.js 16** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Leaflet** - Interactive maps
- **Recharts** - Data visualization
- **Framer Motion** - Animations

## Testing

```bash
# Run all tests
npm test

# API tests only
cd api && python -m pytest tests/ -v

# Frontend tests only
cd web && npm test
```

## Recent Updates

### Version 2.0 (Latest)
- ✅ Fixed all critical errors (deprecated APIs, config conflicts)
- ✅ Modern UI redesign with environmental monitoring aesthetic
- ✅ New components: MetricCard, StatusIndicator, DataChart, ErrorBoundary
- ✅ Unified npm commands for development workflow
- ✅ Comprehensive documentation and guides
- ✅ Clean .gitignore structure
- ✅ Grouped git commits

## Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

- **Issues**: [GitHub Issues](https://github.com/your-repo/issues)
- **Email**: support@srca.com
- **USSD**: *123*1#
- **Documentation**: [docs/](docs/)

## Acknowledgments

Built for African rural communities with love ❤️

- **Africa's Talking** - SMS/USSD services
- **Google Vertex AI** - AI/ML capabilities
- **OpenStreetMap** - Mapping data
- **Dribbble** - UI design inspiration
