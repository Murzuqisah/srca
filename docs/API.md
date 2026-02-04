# SRCA API Documentation

## Base URL

\`\`\`sh
http://localhost:8000
\`\`\`

## Authentication - IMPLEMENTED

All protected endpoints require Bearer token:

\`\`\`bash
Authorization: Bearer <jwt_token>
\`\`\`

### Default Admin Account
- **Email**: admin@srca.com
- **Password**: admin123
- **Role**: admin

### User Roles

- `user` - Basic user access
- `admin` - Full system access (SMS alerts, user management)
- `government` - Government dashboard access
- `ngo` - NGO dashboard access
- `school` - School dashboard access
- `community` - Community dashboard access

### Security Features
- JWT token authentication
- Role-based access control
- Password hashing (bcrypt)
- Rate limiting middleware
- Security headers
- Request logging

## Core Endpoints

### Auth

- `POST /auth/login` - User login (returns JWT token)
- `POST /auth/register` - User registration
- `GET /auth/me` - Get current user info (requires auth)
- `POST /auth/logout` - User logout (requires auth)
- `POST /auth/google` - Google OAuth (future)
- `POST /auth/github` - GitHub OAuth (future)
- `POST /auth/phone` - Phone SMS auth (future)

### Connectivity

- `POST /connectivity/locations/` - Add location
- `POST /connectivity/data/` - Submit connectivity data
- `GET /connectivity/locations/` - List locations

### Map Services

- `GET /map/locations` - Get monitored locations
- `GET /map/heatmap` - Heatmap data
- `GET /map/location/{location_id}` - Location details with AI insights
- `GET /map/coverage/summary` - Coverage summary

### Analytics

- `GET /analytics/dashboard` - Dashboard stats
- `GET /analytics/dashboard/summary` - Dashboard summary
- `GET /analytics/heatmap/` - Connectivity heatmap
- `GET /analytics/predictions/` - AI predictions
- `GET /analytics/coverage-trend` - Coverage trend series
- `GET /analytics/school-metrics` - School performance + usage series
- `GET /analytics/community-reports` - Community report list

### Alerts

- `GET /alerts/` - List alerts
- `POST /alerts/` - Create alert
- `PUT /alerts/{alert_id}/resolve` - Resolve alert
- `GET /alerts/stats` - Alert statistics

### USSD

- `POST /ussd/` - USSD handler

## Data Models

### Location

\`\`\`json
{
  "name": "string",
  "latitude": "number",
  "longitude": "number",
  "region": "string"
}
\`\`\`

### Connectivity Data

\`\`\`json
{
  "location_id": "string",
  "signal_strength": "number",
  "network_type": "string",
  "download_speed": "number",
  "upload_speed": "number",
  "latency": "number",
  "provider": "string"
}
\`\`\`

## Error Responses

\`\`\`json
{
  "detail": "Error message",
  "status_code": 400
}
\`\`\`
