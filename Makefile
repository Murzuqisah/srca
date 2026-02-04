.PHONY: lint format lint-fix format-check install-lint
.PHONY: test-backend test-frontend test

# Install linting dependencies
install-lint:
	cd api && pip install black flake8 isort
	cd web && npm install

# Setup development environment
setup:
	./setup-hooks.sh

# Python linting and formatting
lint-python:
	cd api && . venv/bin/activate && flake8 .
	cd api && . venv/bin/activate && black --check .
	cd api && . venv/bin/activate && isort --check-only .

format-python:
	cd api && . venv/bin/activate && black .
	cd api && . venv/bin/activate && isort .

# JavaScript linting and formatting
lint-js:
	cd web && npm run lint
	cd web && npm run format:check

format-js:
	cd web && npm run lint:fix
	cd web && npm run format

# All linting
lint: lint-python lint-js

# All formatting
format: format-python format-js

# Fix all linting issues
lint-fix:
	cd api && . venv/bin/activate && black .
	cd api && . venv/bin/activate && isort .
	cd web && npm run lint:fix
	cd web && npm run format

# Check formatting
format-check:
	cd api && . venv/bin/activate && black --check .
	cd api && . venv/bin/activate && isort --check-only .
	cd web && npm run format:check

# Tests
test-backend:
	./scripts/run_backend_tests.sh

test-frontend:
	cd web && npm test -- --watchAll=false

test: test-backend test-frontend
