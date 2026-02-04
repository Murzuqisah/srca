# Deployment Guide

## Environment Variables

### Required Variables
\`\`\`bash
# API Configuration
SECRET_KEY=your_jwt_secret_key
ACCESS_TOKEN_EXPIRE_MINUTES=120

# Database
DATABASE_URL=postgresql+asyncpg://user:password@host:port/database

# External APIs
GEMINI_API_KEY=your_vertex_ai_key
AT_USERNAME=your_africastalking_username
AT_API_KEY=your_africastalking_api_key

# Frontend
NEXT_PUBLIC_API_URL=https://your-api-domain.com
GENERATE_SOURCEMAP=false
INLINE_RUNTIME_CHUNK=false
\`\`\`

### Optional OAuth Variables
\`\`\`bash
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
GITHUB_CLIENT_ID=your_github_client_id
GITHUB_CLIENT_SECRET=your_github_client_secret
\`\`\`

## Vercel Deployment

### Frontend Deployment
1. Connect GitHub repository to Vercel
2. Set build command: `npm run build`
3. Set output directory: `.next` (or leave default for Next.js)
4. Add environment variables in Vercel dashboard (use `NEXT_PUBLIC_API_URL`)

### Backend Deployment
1. Create separate Vercel project for API
2. Set build command: `pip install -r requirements.txt`
3. Set output directory: `api`
4. Configure `vercel.json` for Python runtime

## Content Security Policy

The app includes CSP headers for security:
\`\`\`html
<meta http-equiv="Content-Security-Policy" content="
  default-src 'self';
  script-src 'self' 'unsafe-inline';
  style-src 'self' 'unsafe-inline';
  img-src 'self' data: https:;
  connect-src 'self' https://your-api-domain.com;
">
\`\`\`

## Database Initialization

Run database initialization:
\`\`\`bash
cd api
python3 init_db.py
\`\`\`

## Production Checklist

- [ ] Environment variables configured
- [ ] Database initialized with sample data
- [ ] CSP headers properly configured
- [ ] OAuth credentials set up (if using)
- [ ] API endpoints accessible
- [ ] Frontend builds without errors
- [ ] Authentication flow working
- [ ] Dark/light mode toggle functional
