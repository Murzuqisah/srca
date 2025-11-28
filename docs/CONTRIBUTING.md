# Contributing to SRCA

## Development Setup

1. Fork the repository
2. Clone your fork: `git clone <your-fork-url>`
3. Create feature branch: `git checkout -b feature/amazing-feature`
4. Install dependencies: `./start.sh`

## Code Standards

### Python (API)

- Follow PEP 8
- Use Black for formatting: `black api/`
- Type hints required
- Docstrings for all functions

### JavaScript (Web)

- ESLint configuration
- Prettier formatting
- JSDoc comments

### Commit Messages

Use Conventional Commits format:

\`\`\`sh
feat: add USSD menu system
fix: resolve authentication bug
docs: update API documentation
\`\`\`

## Testing

### API Tests

\`\`\`bash
cd api
pytest tests/ -v --cov=.
\`\`\`

### Frontend Tests

\`\`\`bash
cd web
npm test -- --coverage
\`\`\`

## Pull Request Process

1. Update documentation
2. Add tests for new features
3. Ensure all tests pass
4. Update CHANGELOG.md
5. Request review from maintainers

## Code Review Guidelines

- Focus on functionality and security
- Check test coverage
- Verify documentation updates
- Ensure mobile responsiveness (frontend)

## Issue Reporting

Use GitHub Issues with:

- Clear description
- Steps to reproduce
- Expected vs actual behavior
- Environment details
