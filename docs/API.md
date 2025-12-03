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
- `POST /connectivity/analyze/{id}` - AI analysis

### Analytics

- `GET /analytics/dashboard/` - Dashboard stats
- `GET /analytics/heatmap/` - Connectivity heatmap
- `GET /analytics/trends/` - Performance trends

### Alerts

- `POST /alerts/send-sms/` - Send SMS alert
- `GET /alerts/` - List alerts
- `POST /alerts/` - Create alert

### USSD

- `POST /ussd/callback` - USSD callback handler
- `GET /ussd/menu/{session_id}` - Get USSD menu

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
  "speed_mbps": "number",
  "latency_ms": "number",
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
