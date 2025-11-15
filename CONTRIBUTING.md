# Contributing to React + TypeScript + Webpack

Thank you for your interest in contributing! This document provides guidelines and instructions for contributing to this project.

## Code of Conduct

Be respectful, inclusive, and professional. We're building a welcoming community.

## Getting Started

### Prerequisites

- Node.js 16+ and npm installed
- Git knowledge (basic commits and pull requests)

### Development Setup

1. **Clone the repository:**

   ```powershell
   git clone https://github.com/yourusername/react-ts-webpack.git
   cd react-ts-webpack
   ```

2. **Install dependencies:**

   ```powershell
   npm install
   ```

3. **Set up git hooks:**

   ```powershell
   npm run prepare
   ```

4. **Create a feature branch:**

   ```powershell
   git checkout -b feature/your-feature-name
   ```

5. **Start development:**
   ```powershell
   npm start
   ```

## Making Changes

### Code Style

- **Follow ESLint rules**: Run `npm run lint:fix` to auto-fix issues
- **Format code**: Run `npm run format` before committing
- **Use TypeScript**: Add proper types to all functions and components
- **Write tests**: Add tests for new features in `src/`

### Before Committing

1. **Run type-check:**

   ```powershell
   npm run type-check
   ```

2. **Run tests:**

   ```powershell
   npm test
   ```

3. **Run lint & format:**

   ```powershell
   npm run lint:fix
   npm run format
   ```

4. **Verify the build:**
   ```powershell
   npm run build
   ```

Pre-commit hooks (`husky` + `lint-staged`) will run automatically, but it's good to test manually first.

## Commit Messages

Use clear, descriptive commit messages:

- ✅ Good: `feat: add TypeScript path alias support`
- ✅ Good: `fix: resolve ESLint plugin import issue`
- ✅ Good: `docs: update RESOURCES.md with best practices`
- ❌ Avoid: `fixed stuff`, `update`, `changes`

### Commit Format (Optional but Recommended)

Follow the [Conventional Commits](https://www.conventionalcommits.org/) format:

```
<type>(<scope>): <subject>

<body>

<footer>
```

**Types:**

- `feat`: A new feature
- `fix`: A bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, missing semicolons, etc.)
- `refactor`: Code refactoring without feature or bug changes
- `perf`: Performance improvements
- `test`: Adding or updating tests
- `chore`: Build, dependencies, or tooling changes

## Testing

### Running Tests

```powershell
npm test              # Run all tests once
npm run test:watch   # Run tests in watch mode
```

### Writing Tests

- Place test files next to components: `Component.test.tsx`
- Use Jest + React Testing Library patterns
- Test behavior, not implementation details
- Aim for >80% code coverage

Example:

```typescript
import App from './app';

test('App renders a heading', () => {
  expect(App).toBeDefined();
});
```

## Pull Request Process

1. **Create a descriptive title:**
   - Example: `feat: add user authentication module`

2. **Fill in the PR template:**
   - Describe what you changed and why
   - Link related issues
   - Add screenshots for UI changes

3. **Ensure all checks pass:**
   - ✅ ESLint
   - ✅ TypeScript type-check
   - ✅ Tests
   - ✅ Build succeeds

4. **Request a review:**
   - Ask maintainers to review your PR
   - Respond to feedback promptly

5. **Merge:**
   - Rebase and merge (preferred) or squash and merge
   - Delete your feature branch after merging

## Reporting Issues

### Bug Reports

Include:

- Clear title and description
- Steps to reproduce
- Expected vs. actual behavior
- Environment (Node version, OS, npm version)
- Screenshots/logs if applicable

### Feature Requests

Include:

- Clear use case
- Benefits
- Proposed implementation (optional)
- Related issues or discussions

## Project Structure

- `src/` — Source code (React components, styles)
- `public/` — Static assets
- `webpack.config.js` — Webpack configuration
- `tsconfig.json` — TypeScript configuration
- `eslint.config.mjs` — ESLint configuration
- `jest.config.js` — Jest configuration
- `.husky/` — Git hooks
- `RESOURCES.md` — Learnings and best practices

## Questions?

- Check [RESOURCES.md](./RESOURCES.md) for learnings and best practices
- Review [README.md](./README.md) for setup and usage
- Open an issue to ask questions

---

**Happy Contributing! 🎉**
