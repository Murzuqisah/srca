# SRCA - Smart Rural Connectivity Assist

> AI-powered connectivity mapping and optimization for rural African communities

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Python 3.11+](https://img.shields.io/badge/python-3.11+-blue.svg)](https://www.python.org/downloads/)
[![Node.js 18+](https://img.shields.io/badge/node-18+-green.svg)](https://nodejs.org/)

## 🌍 Overview

SRCA provides real-time network analysis, USSD reporting (*123*1#), SMS alerts, and AI-powered recommendations using Vertex AI to help improve connectivity across rural Africa.

## ⚡ Quick Start

### One-Command Setup
\`\`\`bash
git clone <repository-url>
cd smart-rural-connectivity-assist
cp .env.example .env
# Edit .env with your API keys
./scripts/dev.sh
\`\`\`

### Manual Setup
\`\`\`bash
# Backend
cd api
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python main.py

# Frontend (new terminal)
cd web
npm install
npm run dev
\`\`\`

### Access Points
- **Web App**: http://localhost:3000
- **API**: http://localhost:8000
- **API Docs**: http://localhost:8000/docs
- **USSD**: *123*1#

## 🎯 Key Features

- **🗺️ Interactive Maps**: Real-time coverage visualization
- **🤖 AI Analysis**: Vertex AI-powered insights
- **📱 USSD Integration**: Works on any phone (*123*1#)
- **💬 SMS Alerts**: Africa's Talking API integration
- **👥 Multi-User**: Government, NGO, Community, School dashboards
- **📊 Analytics**: Comprehensive reporting and trends

## 🏗️ Architecture

\`\`\`
smart-rural-connectivity-assist/
├── api/          # FastAPI backend
├── web/          # Next.js frontend
├── docs/         # Documentation
├── scripts/      # Utility scripts
└── data/         # Sample data
\`\`\`

## 📚 Documentation

- **[User Guide](docs/USER_GUIDE.md)** - For all user types
- **[Developer Guide](docs/DEVELOPER.md)** - Setup and development
- **[API Documentation](docs/API.md)** - API reference
- **[Deployment Guide](docs/DEPLOYMENT.md)** - Production deployment

## 🚀 Technology Stack

### Backend
- **FastAPI** - Modern Python web framework
- **PostgreSQL** - Primary database
- **Vertex AI** - Google's AI platform
- **Africa's Talking** - SMS/USSD services

### Frontend
- **Next.js 15** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Leaflet** - Interactive maps

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

- **Issues**: [GitHub Issues](https://github.com/your-repo/issues)
- **Email**: support@srca.com
- **USSD**: *123*1#
- **Documentation**: [docs/](docs/)

## 🌟 Acknowledgments

Built for African rural communities with ❤️

- **Africa's Talking** - SMS/USSD services
- **Google Vertex AI** - AI/ML capabilities
- **OpenStreetMap** - Mapping data
