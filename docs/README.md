# SRCA - Smart Rural Connectivity Assist

## Overview

SRCA is an AI-powered connectivity mapping and optimization system designed for rural African communities. It provides real-time network analysis, USSD reporting (*123*1#), SMS alerts, and intelligent recommendations using Vertex AI.

## Quick Start

### Prerequisites
- Python 3.11+
- Node.js 18+
- PostgreSQL (optional - Docker available)

### 1. Clone & Setup
\`\`\`bash
git clone <repository-url>
cd smart-rural-connectivity-assist
cp .env.example .env
# Edit .env with your API keys
\`\`\`

### 2. Start Backend
\`\`\`bash
cd api
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
python main.py
\`\`\`

### 3. Start Frontend
\`\`\`bash
cd web
npm install
npm run dev
\`\`\`

### 4. Access Application
- **Frontend**: http://localhost:3000
- **API**: http://localhost:8000
- **API Docs**: http://localhost:8000/docs

## Key Features

- **Real-time Network Monitoring**: Track signal strength, speeds, latency
- **AI-Powered Analysis**: Vertex AI integration for intelligent insights
- **USSD Integration**: Community reporting via *123*1#
- **SMS Alerts**: Africa's Talking API for notifications
- **Interactive Maps**: Coverage visualization with cell towers
- **Multi-User Dashboards**: Government, NGO, Community, School interfaces

## Important Notes

- **Auth persistence**: The current user store is in-memory for local development. Replace with database-backed storage before production.

## USSD Access

Dial **\*123\*1#** to:
- Check network coverage
- Report connectivity issues
- Get network optimization tips
- Access emergency services

## Links

- [API Documentation](API.md)
- [User Guide](USER_GUIDE.md)
- [Developer Guide](DEVELOPER.md)
- [Deployment Guide](DEPLOYMENT.md)

## Architecture

\`\`\`
SRCA/
├── api/          # FastAPI backend
├── web/          # Next.js frontend  
├── docs/         # Documentation
└── scripts/      # Utility scripts
\`\`\`

## Support

- **Issues**: GitHub Issues
- **Email**: support@srca.com
- **USSD**: *123*1#
