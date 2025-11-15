# 📚 Resources & Best Practices

A guide to understanding this React + TypeScript + Webpack template, with key learnings and external resources.

## Table of Contents

1. [Key Learnings](#key-learnings)
2. [Best Practices](#best-practices)
3. [External Resources](#external-resources)

---

## Key Learnings

### 1. ESLint 9 Flat Config Migration

**What Changed:**

- ESLint v9 deprecated `.eslintrc.json` in favor of `eslint.config.mjs`
- Plugins must use **namespace imports** to avoid ESM/CJS compatibility issues

**Implementation:**

```javascript
// ✅ Correct (Flat Config with namespace imports)
import * as react from 'eslint-plugin-react';
import * as typescript from '@typescript-eslint/eslint-plugin';

// ❌ Avoid (default imports may fail in ESM)
import react from 'eslint-plugin-react';
```

**Key Takeaway:** Always ensure `globals`, `@eslint/js`, and the parser are explicitly imported. Test `npm run lint` after any changes.

---

### 2. TypeScript Path Aliases Must Align Across Tools

**The Problem:**

- Webpack defines aliases: `@` → `src`
- TypeScript won't recognize them unless explicitly mapped
- Type-checking fails even if the build succeeds

**Solution:**

```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"]
    }
  }
}
```

**Key Takeaway:** Always sync webpack aliases with TypeScript paths. Use `npm run type-check` to catch misalignment early.

---

### 3. Testing Requires Extra Dependencies

**Common Pitfall:**
Jest no longer includes `jest-environment-jsdom` by default (since Jest 28).

**Required Packages:**

```json
{
  "jest": "^29.6.4",
  "ts-jest": "^29.1.0",
  "@types/jest": "^29.5.5",
  "jest-environment-jsdom": "^29.x.x"
}
```

**Key Takeaway:** Test your test setup first. Run `npm test` early to catch missing dependencies.

---

### 4. Pre-commit Hooks Need Git Context

**The Issue:**
Husky requires a `.git` directory to install hooks. It will silently skip if not in a git repository.

**Solution:**

```powershell
git init
npm run prepare
npx husky install
```

**Key Takeaway:** Initialize git early. Don't wait until you're ready to commit to set up hooks.

---

### 5. npm Package Versioning is Critical

**Best Practices:**

1. Verify package versions exist:

   ```powershell
   npm view <package-name> versions
   ```

2. Check engine requirements:

   ```powershell
   npm info <package-name>
   ```

3. Run `npm audit` regularly:
   ```powershell
   npm audit
   npm audit fix
   npm audit fix --force
   ```

**Key Takeaway:** Test npm install locally before committing. Use `npm audit` to identify vulnerabilities early.

---

### 6. Webpack's Hot Module Replacement (HMR) Improves DX

**Configuration:**

```javascript
devServer: {
  hot: true,                    // Enable HMR
  historyApiFallback: true,     // SPA routing fallback
  port: 3000,
  open: true,
}
```

**Dev vs. Production Source Maps:**

- **Dev**: `eval-cheap-module-source-map` — Fast rebuilds, maps to source
- **Prod**: `source-map` — Complete debugging info

**Key Takeaway:** Enable HMR and fast source maps in dev. They dramatically improve feedback loops.

---

### 7. Prettier + ESLint Integration Prevents Conflicts

**The Problem:**
ESLint and Prettier can enforce conflicting rules (semicolons, quotes, spacing).

**Solution:**
Use `eslint-config-prettier` to disable conflicting rules:

```javascript
import prettier from 'eslint-config-prettier';

export default [
  {
    /* your configs */
  },
  prettier, // Disable conflicting rules
];
```

**Best Practice Order:**

1. Run `npm run lint:fix` first (fixes structural issues)
2. Run `npm run format` second (applies formatting)

**Key Takeaway:** Always use `eslint-config-prettier`. Without it, linter and formatter will fight each other.

---

### 8. React 19 Uses Automatic JSX Transform

**What Changed:**
With `"jsx": "react-jsx"` in `tsconfig.json`, you **don't need** to import React in every file.

**Old Way (React 17 and earlier):**

```tsx
import React from 'react';
export const Component = () => <div>Hello</div>;
```

**New Way (React 17.2+):**

```tsx
// No React import needed!
export const Component = () => <div>Hello</div>;
```

**Key Takeaway:** Modern React eliminates boilerplate imports.

---

### 9. Source Maps Are Essential for Production

**Why Source Maps Matter:**

- Minified production code is unreadable
- Source maps trace errors back to original TypeScript/JSX
- Critical for debugging user-reported issues

**Configuration:**

```javascript
devtool: 'source-map', // Include in production build
```

**Deployment Consideration:**

- Include `.map` files in your build output
- Upload to error tracking service (Sentry, Rollbar, etc.)

**Key Takeaway:** Never skip source maps in production. They're your safety net for debugging.

---

### 10. Lint-staged Reduces CI Burden

**What It Does:**
Runs linters/formatters **only on staged files**, not the entire codebase.

**Configuration:**

```json
{
  "lint-staged": {
    "src/**/*.{ts,tsx,js,jsx}": ["npm run lint:fix", "npm run format", "git add"]
  }
}
```

**Benefits:**

- ✅ Faster pre-commit checks (seconds, not minutes)
- ✅ Catches issues before they reach CI
- ✅ Encourages smaller, focused commits

**Key Takeaway:** Lint-staged is a developer experience multiplier.

---

### 11. Webpack Entry Points & Output Structure

**Multi-entry Consideration:**

- This template uses a single entry (`src/index.tsx`)
- For larger apps, consider splitting into multiple bundles:

```javascript
entry: {
  main: './src/index.tsx',
  admin: './src/admin/index.tsx',
}
```

**Output Naming:**

- **Dev**: Simple names (`js/bundle.js`) for easy debugging
- **Prod**: Content hashes (`js/[name].[contenthash].js`) for caching

**Key Takeaway:** Plan your entry points early.

---

### 12. CSS Extraction vs. CSS-in-JS

**This Template Uses CSS Extraction:**

- Global styles in `styles.css`
- Webpack extracts to separate CSS file in production
- Benefit: Leverage browser caching for CSS

**For Component-Scoped Styles, Consider:**

1. **CSS Modules**: `Component.module.css` (scoped, zero-runtime)
2. **CSS-in-JS**: Styled-components, Emotion (dynamic, bundle size cost)

**Key Takeaway:** CSS Modules scale better than global CSS for larger projects.

---

### 13. Redux Toolkit for State Management

**What is Redux Toolkit?**
Redux Toolkit is the official, opinionated way to write Redux. It simplifies state management by:

- Reducing boilerplate (no action creators needed)
- Built-in Immer for immutable updates
- Integrated Thunk middleware for async operations
- Better TypeScript support

**Project Structure:**

```
src/
├── store/
│   ├── store.ts              # Redux store configuration
│   └── slices/
│       ├── counterSlice.ts    # Example slice (reducer + actions)
│       └── featureSlice.ts    # Add more slices here
├── components/
│   └── Counter.tsx            # Component using Redux
└── index.tsx                  # App wrapped with Redux Provider
```

**Creating a Slice (Redux in Redux Toolkit):**

```typescript
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface CounterState {
  value: number;
}

const initialState: CounterState = {
  value: 0,
};

export const counterSlice = createSlice({
  name: 'counter',
  initialState,
  reducers: {
    increment: (state) => {
      state.value += 1; // Immer handles immutability
    },
    decrement: (state) => {
      state.value -= 1;
    },
    incrementByAmount: (state, action: PayloadAction<number>) => {
      state.value += action.payload;
    },
  },
});

export const { increment, decrement, incrementByAmount } = counterSlice.actions;
export default counterSlice.reducer;
```

**Using Redux in Components:**

```typescript
import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from '@/store/store';
import { increment, decrement } from '@/store/slices/counterSlice';

export const Counter: React.FC = () => {
  const count = useSelector((state: RootState) => state.counter.value);
  const dispatch = useDispatch<AppDispatch>();

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => dispatch(increment())}>+</button>
      <button onClick={() => dispatch(decrement())}>-</button>
    </div>
  );
};
```

**Adding Async Operations (Thunk):**

```typescript
import { createAsyncThunk } from '@reduxjs/toolkit';

export const fetchData = createAsyncThunk('feature/fetchData', async (id: string) => {
  const response = await fetch(`/api/data/${id}`);
  return response.json();
});

export const featureSlice = createSlice({
  name: 'feature',
  initialState,
  reducers: {
    /* ... */
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchData.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchData.fulfilled, (state, action) => {
        state.data = action.payload;
        state.loading = false;
      })
      .addCase(fetchData.rejected, (state) => {
        state.loading = false;
      });
  },
});
```

**Key Takeaway:**

- Redux Toolkit eliminates Redux boilerplate
- Use slices for organized state structure
- Immer enables "mutable" update syntax without side effects
- TypeScript support for type-safe actions and selectors

---

### 14. React Router v6 for Client-Side Routing

**What is React Router v6?**
React Router is the standard routing library for React SPAs (Single Page Applications). Key features:

- Declarative route definitions
- Nested routing support
- Programmatic navigation with `useNavigate`
- Dynamic route matching
- Built-in 404 handling

**Project Structure:**

```
src/
├── pages/
│   ├── HomePage.tsx
│   ├── AboutPage.tsx
│   └── NotFoundPage.tsx
├── app.tsx           # Routes defined here
└── index.tsx         # Wrapped with BrowserRouter
```

**Basic Routing Setup:**

```typescript
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';

export const App: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="*" element={<NotFoundPage />} /> {/* Catch-all for 404 */}
    </Routes>
  );
};
```

**Navigation with Link vs useNavigate:**

```typescript
// Declarative: Use <Link> for regular navigation
import { Link } from 'react-router-dom';
<Link to="/about">Go to About</Link>

// Programmatic: Use useNavigate for navigation after actions
import { useNavigate } from 'react-router-dom';
const navigate = useNavigate();
navigate('/about'); // After form submission, etc.
```

**Route Parameters:**

```typescript
// Define route with parameter
<Route path="/user/:userId" element={<UserPage />} />

// Use in component
import { useParams } from 'react-router-dom';
export const UserPage: React.FC = () => {
  const { userId } = useParams<{ userId: string }>();
  return <div>User ID: {userId}</div>;
};
```

**Nested Routes:**

```typescript
<Route path="/dashboard" element={<DashboardLayout />}>
  <Route index element={<Overview />} />
  <Route path="analytics" element={<Analytics />} />
  <Route path="settings" element={<Settings />} />
</Route>
```

**Key Takeaway:**

- Always use `<Link>` for navigation between routes (prevents full page reload)
- Use `useNavigate` for programmatic navigation (after actions, redirects)
- Organize pages in `src/pages/` directory
- BrowserRouter enables URL sync with UI state
- Nested routes create flexible layout structures

---

## Best Practices

### Code Organization

- Use **path aliases** (`@/*`) for cleaner imports across the project
- Group imports: React → external libraries → Redux → local files
- Use functional components with React.FC type
- Organize Redux slices by domain: `src/store/slices/user/`, `src/store/slices/auth/`, etc.

### Redux Best Practices

- **Normalize state shape**: Avoid deeply nested data structures
- **Selectors for derived state**: Use reselect for memoized selectors to avoid unnecessary re-renders
- **Keep reducers pure**: Never mutate state directly (Redux Toolkit + Immer handles this)
- **One slice per domain**: Keep auth state separate from user state, etc.
- **Use TypeScript**: Export `RootState` and `AppDispatch` types for type-safe selectors/dispatch
- **Async operations**: Use Redux Thunk for side effects like API calls
- **Testing slices**: Test reducers, actions, and selectors independently

Example selector:

```typescript
export const selectCounterValue = (state: RootState) => state.counter.value;
export const selectCounterDoubled = (state: RootState) => state.counter.value * 2;
```

### React Router Best Practices

- **Use `<Link>` for navigation**: Preserves app state, avoids full page reload
- **Use `useNavigate` for programmatic navigation**: After form submissions, redirects, etc.
- **Organize pages by route**: Keep page components in `src/pages/` directory
- **Route parameter validation**: Use TypeScript to type route params
- **Nested routes for layouts**: Create shared UI layouts with nested route structure
- **Lazy load routes**: Use React.lazy() for code splitting large route components
- **Handle 404s**: Always include a catch-all route (`path="*"`) at the end
- **Preserve scroll position**: Implement scroll-to-top on route change for better UX

Example:

```typescript
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};
```

### Testing

- Write tests alongside components (e.g., `Component.test.tsx`)
- Use Jest + `ts-jest` for TypeScript support
- Test behavior, not implementation details
- For Redux: test slices, actions, and selectors independently
- Mock Redux in component tests or use `redux-mock-store`
- For routes: use `MemoryRouter` in tests instead of `BrowserRouter`

### Performance

- Enable **code splitting** with Webpack chunks
- Use **content hashing** in filenames for browser caching
- Monitor bundle size with `webpack-bundle-analyzer`
- Use Redux selectors to prevent unnecessary re-renders
- Consider Redux DevTools for debugging state changes
- **Lazy load route components** to split bundles per route

Example lazy loading:

```typescript
const HomePage = React.lazy(() => import('./pages/HomePage'));
<Route path="/" element={<Suspense fallback={<Loading />}><HomePage /></Suspense>} />
```

### Security

- Keep dependencies updated: `npm audit fix`
- Use `npm ci` instead of `npm install` in CI/CD pipelines
- Review security advisories regularly
- Never store sensitive data (passwords, tokens) in Redux; use secure storage

### Development Workflow

1. Create a feature branch: `git checkout -b feature/my-feature`
2. Make changes (pre-commit hooks run automatically)
3. Run tests: `npm test`
4. Run full validation: `npm run ci`
5. Push and create a pull request

---

## External Resources

### Official Documentation

- **[React Documentation](https://react.dev)** — UI library guide
- **[TypeScript Handbook](https://www.typescriptlang.org/docs)** — Language reference
- **[Webpack Documentation](https://webpack.js.org)** — Module bundler guide
- **[Jest Documentation](https://jestjs.io)** — Testing framework

### Tools & Configuration

- **[ESLint 9 Migration Guide](https://eslint.org/docs/latest/use/migrate-to-9.0.0)** — Flat Config format
- **[Prettier Documentation](https://prettier.io)** — Code formatter
- **[Husky Documentation](https://typicode.github.io/husky)** — Git hooks
- **[lint-staged](https://github.com/lint-staged/lint-staged)** — Pre-commit linting
- **[Redux Toolkit Documentation](https://redux-toolkit.js.org/)** — Official Redux guide
- **[Redux DevTools](https://github.com/reduxjs/redux-devtools)** — Browser extension for debugging Redux
- **[React Router Documentation](https://reactrouter.com/)** — Client-side routing guide

### Learning Resources

- **[Webpack 5 Course](https://www.udemy.com/course/webpack-5/)** — In-depth Webpack
- **[TypeScript Deep Dive](https://basarat.gitbook.io/typescript/)** — TypeScript patterns
- **[React Patterns](https://patterns.dev/posts/react-patterns/)** — Component patterns
- **[Modern JavaScript](https://javascript.info/)** — Core concepts
- **[Redux Essentials](https://redux.js.org/tutorials/essentials/part-1-overview-concepts)** — Redux fundamentals
- **[Redux Style Guide](https://redux.js.org/style-guide/style-guide)** — Best practices
- **[Immer Documentation](https://immerjs.github.io/immer/)** — Immutable updates

### Community

- **[React Community](https://react.dev/community)** — Forums, blogs, podcasts
- **[Stack Overflow](https://stackoverflow.com/questions/tagged/react)** — Q&A for React
- **[GitHub Discussions](https://github.com/facebook/react/discussions)** — Feature discussions

---

## Quick Cheat Sheet

| Task                 | Command              |
| -------------------- | -------------------- |
| Install dependencies | `npm install`        |
| Start development    | `npm start`          |
| Run tests            | `npm test`           |
| Type checking        | `npm run type-check` |
| Lint code            | `npm run lint`       |
| Auto-fix linting     | `npm run lint:fix`   |
| Format code          | `npm run format`     |
| Build for production | `npm run build`      |
| Setup git hooks      | `npm run prepare`    |

---

**Last Updated:** November 15, 2025
