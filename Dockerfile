# Multi-service Dockerfile for development
# Use docker-compose.yml for production deployment

FROM python:3.11-slim

# Install Node.js
RUN apt-get update && apt-get install -y \
    curl \
    && curl -fsSL https://deb.nodesource.com/setup_18.x | bash - \
    && apt-get install -y nodejs \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Copy and install Python dependencies
COPY api/requirements.txt ./api/
RUN pip install --no-cache-dir -r api/requirements.txt

# Copy and install Node.js dependencies
COPY web/package*.json ./web/
RUN cd web && npm ci

# Copy application code
COPY . .

# Expose ports
EXPOSE 8000 3000

# Default command (override in docker-compose)
CMD ["python", "api/main.py"]
