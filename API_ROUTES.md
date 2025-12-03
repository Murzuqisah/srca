# SRCA API Routes Mapping

## Backend Routes (FastAPI)

### Authentication (`/auth`)
- `POST /auth/login` - User login
- `POST /auth/register` - User registration

### Analytics (`/analytics`) 
- `GET /analytics/dashboard` - Dashboard statistics
- `GET /analytics/dashboard/summary` - Dashboard summary (renamed to avoid conflict)
- `GET /analytics/heatmap/` - Heatmap data
- `GET /analytics/predictions/` - AI predictions

### Map Services (`/map`)
- `GET /map/towers` - Get cell tower data
- `GET /map/map-data` - Complete map data with coverage zones
- `POST /map/user-coverage` - Get coverage for user location

### Connectivity (`/connectivity`)
- `POST /connectivity/locations/` - Add new location
- `GET /connectivity/locations/` - Get all locations  
- `POST /connectivity/data/` - Submit connectivity data

### USSD (`/ussd`)
- `POST /ussd/` - Handle USSD requests

### Alerts (`/alerts`)
- `GET /alerts/` - Get alerts list
- `POST /alerts/send-sms` - Send SMS alert

### Core Endpoints
- `GET /` - Root endpoint
- `GET /health` - Health check
- `GET /docs` - API documentation

## Frontend API Calls

### Dashboard Pages
- **Main Dashboard**: `GET /analytics/dashboard` ✅
- **Admin Dashboard**: `GET /analytics/dashboard` ✅  
- **NGO Dashboard**: `GET /analytics/dashboard` ✅
- **Community Dashboard**: Uses mock data (no API calls)
- **Government Dashboard**: Uses mock data (no API calls)
- **School Dashboard**: Uses mock data (no API calls)

### Authentication Pages
- **Login Page**: `POST /auth/login` ✅
- **Signup Page**: `POST /auth/register` ✅

### Test Pages
- **Test Page**: 
  - `GET /map/towers` ✅
  - `GET /analytics/dashboard` ✅
  - `POST /auth/login` ✅

### Map Components
- **ConnectivityMap**: `GET /map/towers` ✅

## Status: ✅ All Critical Endpoints Aligned

### Fixed Issues:
1. ✅ Removed trailing slashes from frontend API calls
2. ✅ Renamed conflicting `/analytics/dashboard/` endpoint to `/analytics/dashboard/summary`
3. ✅ All authentication endpoints properly mapped
4. ✅ Map and connectivity endpoints working
5. ✅ USSD endpoints with proper validation

### Notes:
- Some dashboard pages use mock data instead of API calls for demonstration
- All critical user flows (login, dashboard, map) have working API endpoints
- Error handling implemented on both frontend and backend
