# SRCA Developer Guide

## Quick Setup

### Prerequisites
\`\`\`bash
# Required
Python 3.11+
Node.js 18+
Git

# Optional (Docker alternatives available)
PostgreSQL 14+
Redis 6+
\`\`\`

### Environment Setup
\`\`\`bash
# 1. Clone repository
git clone <repo-url>
cd smart-rural-connectivity-assist

# 2. Copy environment file
cp .env.example .env

# 3. Add your API keys to .env
GEMINI_API_KEY=your_vertex_ai_key
AT_USERNAME=your_africastalking_username
AT_API_KEY=your_africastalking_api_key
SECRET_KEY=your_jwt_secret_key
DATABASE_URL=postgresql://user:pass@localhost/srca
\`\`\`

### Backend Setup
\`\`\`bash
cd api

# Create virtual environment
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Initialize database
python init_db.py

# Start server
python main.py
\`\`\`

### Frontend Setup
\`\`\`bash
cd web

# Install dependencies
npm install

# Start development server
npm run dev
\`\`\`

## Architecture

### Backend (FastAPI)
\`\`\`
api/
├── core/           # Configuration
├── models/         # Database models
├── routes/         # API endpoints
├── services/       # Business logic
└── tests/          # Test suites
\`\`\`

### Frontend (Next.js)
\`\`\`
web/src/
├── app/            # Pages (App Router)
├── components/     # Reusable components
├── lib/            # Utilities
└── __tests__/      # Test files
\`\`\`

## API Endpoints

### Authentication
\`\`\`http
POST /auth/login
POST /auth/register
\`\`\`

### Connectivity
\`\`\`http
GET  /connectivity/locations
POST /connectivity/locations
POST /connectivity/data
\`\`\`

### Analytics
\`\`\`http
GET /analytics/dashboard
GET /analytics/heatmap
GET /analytics/predictions
GET /analytics/coverage-trend
GET /analytics/school-metrics
GET /analytics/community-reports
\`\`\`

### Map Services
\`\`\`http
GET  /map/locations
GET  /map/coverage/summary
GET  /map/heatmap
GET  /map/location/{location_id}
\`\`\`

### Communication
\`\`\`http
POST /ussd/
GET  /alerts/
POST /alerts/
PUT  /alerts/{alert_id}/resolve
GET  /alerts/stats
\`\`\`

## Testing

### Backend Tests
\`\`\`bash
cd api
pytest tests/ -v --cov=.
\`\`\`

If you do not have Python 3.11 locally, use the Docker runner:
\`\`\`bash
./scripts/run_backend_tests.sh
\`\`\`

### Frontend Tests
\`\`\`bash
cd web
npm test
npm run test:watch
\`\`\`

### Integration Tests
\`\`\`bash
# Start backend first
cd api && python main.py

# Run integration tests
cd web && npm test -- --testPathPattern=integration
\`\`\`

## Development Tools

### Code Quality
\`\`\`bash
# Python formatting
black api/
flake8 api/

# JavaScript/TypeScript
npm run lint
npm run format
\`\`\`

### Database Management
\`\`\`bash
# Initialize tables
python init_db.py

# Recreate tables (drop and recreate manually if needed)
# - Stop the API
# - Drop the database (or delete SQLite file if using sqlite)
# - Re-run init_db.py
\`\`\`

## Adding Features

### 1. Backend Feature
\`\`\`bash
# 1. Create service
touch api/services/new_service.py

# 2. Create route
touch api/routes/new_route.py

# 3. Add to main app
# Edit api/main_modular.py

# 4. Create tests
touch api/tests/test_new_feature.py
\`\`\`

### 2. Frontend Feature
\`\`\`bash
# 1. Create component
touch web/src/components/NewComponent.tsx

# 2. Create page
mkdir web/src/app/new-page
touch web/src/app/new-page/page.tsx

# 3. Add tests
touch web/src/__tests__/NewComponent.test.tsx
\`\`\`

## Debugging

### Backend Debugging
\`\`\`python
# Add to any file
import pdb; pdb.set_trace()

# Or use logging
import logging
logging.basicConfig(level=logging.DEBUG)
\`\`\`

### Frontend Debugging
\`\`\`javascript
// Browser console
console.log('Debug info:', data)

// React DevTools
// Install browser extension
\`\`\`

### API Testing
\`\`\`bash
# Using curl
curl -X POST http://localhost:8000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password"}'

# Using httpie
http POST localhost:8000/auth/login email=test@example.com password=password
\`\`\`

## Deployment

### Development
\`\`\`bash
# Start all services
./scripts/dev.sh

# Or individually
cd api && python main.py &
cd web && npm run dev &
\`\`\`

### Production
\`\`\`bash
# Build frontend
cd web && npm run build

# Start with PM2
pm2 start ecosystem.config.js

# Or with Docker
docker-compose up -d
\`\`\`

## Security

### Environment Variables
\`\`\`bash
# Never commit .env files
# Use strong secrets
# Rotate API keys regularly
\`\`\`

### API Security
\`\`\`python
# All endpoints use JWT authentication
# Rate limiting enabled
# Input validation with Pydantic
# CORS properly configured
\`\`\`

## Monitoring

### Health Checks
\`\`\`http
GET /health
GET /docs  # API documentation
\`\`\`

### Logs
\`\`\`bash
# Backend logs
tail -f api/logs/app.log

# Frontend logs
# Check browser console
\`\`\`

## Contributing

### Git Workflow
\`\`\`bash
# 1. Create feature branch
git checkout -b feature/new-feature

# 2. Make changes and commit
git add .
git commit -m "feat: add new feature"

# 3. Push and create PR
git push origin feature/new-feature
\`\`\`

### Code Standards
- **Python**: PEP 8, Black formatting
- **TypeScript**: ESLint, Prettier
- **Commits**: Conventional Commits format
- **Tests**: Minimum 80% coverage

### Pull Request Checklist
- [ ] Tests pass
- [ ] Code formatted
- [ ] Documentation updated
- [ ] No breaking changes
- [ ] Security review completed

## Common Issues

### Backend Won't Start
\`\`\`bash
# Check Python version
python --version

# Check dependencies
pip list

# Check database connection
python -c "from core.config import settings; print(settings.DATABASE_URL)"
\`\`\`

### Frontend Won't Start
\`\`\`bash
# Clear cache
rm -rf .next node_modules
npm install

# Check Node version
node --version
\`\`\`

### API Connection Issues
\`\`\`bash
# Check if backend is running
curl http://localhost:8000/health

# Check CORS settings
# Edit api/main_modular.py
\`\`\`

## Resources

- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [Next.js Documentation](https://nextjs.org/docs)
- [Africa's Talking API](https://developers.africastalking.com/)
- [Vertex AI Documentation](https://cloud.google.com/vertex-ai/docs)
