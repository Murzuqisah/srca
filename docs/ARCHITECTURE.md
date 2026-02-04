# SRCA Modular Architecture

## Core Modules

### 1. Connectivity Engine (`api/modules/connectivity/`)
- Signal strength mapping
- Network performance analysis
- Infrastructure tracking
- Real-time monitoring

### 2. AI/ML Module (`api/modules/ai/`)
- Vertex AI integration
- Predictive analytics
- Optimization algorithms
- Text summarization

### 3. Communication Module (`api/modules/communication/`)
- Africa's Talking integration
- USSD handling
- SMS alerts
- Voice services

### 4. Analytics Module (`api/modules/analytics/`)
- Dashboard data
- Reporting engine
- Trend analysis
- Performance metrics

### 5. Mapping Module (`api/modules/mapping/`)
- Geospatial data processing
- Heatmap generation
- Location services
- Infrastructure visualization

### 6. User Management (`api/modules/auth/`)
- Authentication
- Authorization
- User profiles
- Role management

## Data Flow
\`\`\`
USSD/SMS  Communication Module  Connectivity Engine  AI Module  Analytics  Dashboard
\`\`\`

## Technology Stack
- **Backend**: FastAPI (modular)
- **Frontend**: Next.js (App Router)
- **Database**: PostgreSQL (primary) with SQLite for local/dev fallback
- **Cache**: Redis (optional)
- **AI/ML**: Vertex AI
- **SMS**: Africa's Talking
- **Maps**: Leaflet + OpenStreetMap
- **Deployment**: Docker (optional)
