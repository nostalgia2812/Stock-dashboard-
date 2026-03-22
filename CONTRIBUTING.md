# Contributing to Stock Dashboard

Thank you for your interest in contributing! This document provides guidelines and instructions for contributing to the project.

## Code of Conduct

Please read and follow our [Code of Conduct](CODE_OF_CONDUCT.md).

## Getting Started

### Prerequisites
- Python 3.9+
- Node.js 16+
- Git

### Setup Development Environment

1. **Clone the repository**
   ```bash
   git clone https://github.com/nostalgia2812/Stock-dashboard-.git
   cd Stock-dashboard-
   ```

2. **Set up backend**
   ```bash
   cd backend
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   pip install -r requirements.txt
   ```

3. **Set up frontend**
   ```bash
   cd frontend
   npm install
   ```

4. **Install pre-commit hooks**
   ```bash
   pip install pre-commit
   pre-commit install
   ```

## Development Workflow

### 1. Create a Branch
```bash
git checkout -b feature/your-feature-name
# or
git checkout -b fix/your-bug-fix
```

Branch naming conventions:
- `feature/description` - New features
- `fix/description` - Bug fixes
- `docs/description` - Documentation updates
- `refactor/description` - Code refactoring
- `test/description` - Adding tests

### 2. Make Your Changes

- Follow the existing code style
- Write clear, descriptive commit messages
- Keep commits focused and atomic
- Add tests for new functionality

### 3. Testing

**Backend:**
```bash
cd backend
pytest tests/ -v --cov=.
```

**Frontend:**
```bash
cd frontend
npm test
```

### 4. Pre-commit Checks

Pre-commit hooks will automatically run when you commit. They check:
- Code formatting (Black, Prettier)
- Linting (Flake8, ESLint)
- Security issues
- File size limits

### 5. Submit a Pull Request

1. Push your branch to GitHub
2. Create a Pull Request using the template
3. Ensure CI/CD checks pass
4. Request reviews from maintainers
5. Address review feedback

## Code Style

### Python
- Follow [PEP 8](https://www.python.org/dev/peps/pep-0008/)
- Use [Black](https://github.com/psf/black) for formatting
- Use [isort](https://pycqa.github.io/isort/) for import sorting
- Type hints are encouraged

### JavaScript/React
- Use [Prettier](https://prettier.io/) for formatting
- Follow [Airbnb JavaScript Style Guide](https://github.com/airbnb/javascript)
- Use ESLint rules defined in the project
- Functional components and hooks preferred

## Commit Messages

Write clear, descriptive commit messages:

```
[type]: Brief description (50 chars max)

Longer description explaining the why and what, not the how.
Keep it to 72 characters per line.

Closes #issue_number (if applicable)
```

Types:
- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation
- `style:` - Formatting changes
- `refactor:` - Code refactoring
- `test:` - Adding tests
- `chore:` - Maintenance tasks

## Reporting Issues

When reporting bugs:
1. Use the Bug Report template
2. Include reproduction steps
3. Provide environment details
4. Add relevant logs or screenshots

For feature requests:
1. Use the Feature Request template
2. Describe the use case
3. Suggest implementation if possible

## Questions?

- Check existing issues and discussions
- Create a GitHub Discussion for questions
- Review project documentation

## License

By contributing, you agree that your contributions will be licensed under the same license as the project.

Thank you for contributing!
