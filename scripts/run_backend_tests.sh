#!/bin/bash

set -euo pipefail

PROJECT_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
API_DIR="${PROJECT_ROOT}/api"
PIP_CACHE_VOLUME="srca_pip_cache"

echo "Running backend tests with Python 3.11 via Docker..."

if ! command -v docker >/dev/null 2>&1; then
  echo "Docker not found. Please install Docker or run tests with Python 3.11 locally."
  exit 1
fi

docker run --rm \
  -v "${API_DIR}:/app" \
  -v "${PIP_CACHE_VOLUME}:/root/.cache/pip" \
  -e PIP_CACHE_DIR=/root/.cache/pip \
  -e PIP_DISABLE_PIP_VERSION_CHECK=1 \
  -e PIP_ROOT_USER_ACTION=ignore \
  -e PYTHONWARNINGS="ignore:'crypt' is deprecated.*:DeprecationWarning" \
  -w /app \
  python:3.11-slim \
  /bin/sh -lc "pip install -r requirements.txt && pytest -q"
