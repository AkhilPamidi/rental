# Lendly Rental - React + TypeScript + Webpack + Redux + Router

A modern, production-ready React boilerplate for building rental/property management applications. Built with TypeScript, Webpack, Redux Toolkit, and React Router - perfect for creating scalable rental platforms, booking systems, and property management dashboards.

## 📦 Tech Stack

- **React** 18.3.1 - UI library for building rental interfaces
- **TypeScript** 5.9.3 - Type-safe JavaScript for reliable rental data management
- **Webpack** 5.102.1 - Module bundler with optimized production builds
- **Redux Toolkit** 1.9.7 - State management for rental listings, bookings, and user data
- **React Router** 6.20.1 - Client-side routing for property pages and navigation
- **ESLint** 9.39.1 - Code quality & style (Flat Config)
- **Prettier** 3.6.2 - Code formatter

This template also includes test and pre-commit tooling:

- **Jest** + **ts-jest** for TypeScript tests
- **Husky** + **lint-staged** for running linters/formatters on staged files

## 🏠 Perfect For

- **Rental Property Listings** - Display and manage rental properties
- **Booking & Reservations** - Handle rental bookings and availability
- **Property Management** - Dashboard for landlords and property managers
- **Real Estate Platforms** - Build comprehensive rental marketplaces

## 🚀 Quick Start

### Prerequisites

- Node.js 16+ and npm installed

### Installation

1.  Clone or download the project
2.  Install dependencies:

```powershell
npm install
```

3.  Install Husky hooks (the `prepare` script runs on install, but you can run it manually):

```powershell
npm run prepare
# or
npx husky install
```

4.  Start the development server:

```powershell
npm start
```

The app will open at `http://localhost:3000` with hot reload enabled.

## 📝 Key Scripts

- **Start dev**: `npm start` — Start webpack dev server with HMR (localhost:3000)
- **Dev**: `npm run dev` — Alias for `npm start`
- **Build**: `npm run build` — Create optimized production build
- **Clean**: `npm run clean` — Remove `dist/` folder
- **Type-check**: `npm run type-check` — Run `tsc --noEmit`
- **Test**: `npm test` — Run Jest tests (requires `ts-jest`)
- **Lint**: `npm run lint` — Run ESLint across `src`
- **Lint fix**: `npm run lint:fix` — Run ESLint with `--fix`
- **Format**: `npm run format` — Format source files with Prettier
- **Prepare**: `npm run prepare` — Install Husky git hooks

The `precommit` script calls `lint-staged`, which runs the configured linters/formatters on staged files.

## 📁 Project Structure

- `public/` — Static HTML template and assets (`index.html`, `favicon.ico`)
- `src/` — Application source
  - `components/` — Reusable React components (e.g., `Counter.tsx` - ready for PropertyCard, BookingForm, etc.)
  - `pages/` — Page components for routes (e.g., `HomePage.tsx`, `AboutPage.tsx` - ready for PropertyList, BookingPage, etc.)
  - `store/` — Redux store setup for rental state management
    - `store.ts` — Redux store configuration
    - `slices/` — Redux slices (e.g., `counterSlice.ts` - ready for propertiesSlice, bookingsSlice, userSlice, etc.)
  - `index.tsx` — Entry point with BrowserRouter and Redux Provider
  - `app.tsx` — Root App component with routing
  - `styles.css` — Global styles
- `dist/` — Build output (generated)
- `jest.config.js` — Jest configuration (ts-jest)
- `eslint.config.mjs` — ESLint Flat Config for ESLint v9+
- `tsconfig.json` — TypeScript configuration (includes `paths` mapping for `@` alias)

## ⚙️ Notable Configuration Details

- `webpack.config.js` defines an alias: `@` → `src`. To make TypeScript resolve the same alias, `tsconfig.json` includes:

```json
"baseUrl": ".",
"paths": { "@/*": ["src/*"] }
```

- ESLint uses the new flat config format in `eslint.config.mjs`. If you see plugin import errors, try running `npm install` to ensure dependencies are present.

- `jest.config.cjs` is included for running TypeScript tests with `ts-jest`.

## 🔧 Development Workflow

1.  Install dependencies and prepare hooks:

```powershell
npm install
npm run prepare
```

2.  Start dev server:

```powershell
npm start
```

3.  Lint & format before commit (automatically run by Husky + lint-staged):

```powershell
npm run lint:fix
npm run format
```

4.  Run type checking and tests:

```powershell
npm run type-check
npm test
```

5.  Build for production:

```powershell
npm run build
```

## ✅ Pre-commit / lint-staged

This project uses `husky` to run `lint-staged` on `pre-commit`. The `lint-staged` configuration in `package.json` runs ESLint and Prettier on staged files:

```json
"lint-staged": {
  "src/**/*.{ts,tsx,js,jsx}": [
    "npm run lint:fix",
    "npm run format",
    "git add"
  ]
}
```

## 🧪 Tests

Jest + `ts-jest` are included for TypeScript testing. Add test files under `src/` (e.g. `src/app.test.tsx`) and run:

```powershell
npm test
```

## 🔄 Redux State Management

This template includes **Redux Toolkit** for centralized state management - ideal for rental applications managing properties, bookings, users, and filters. It's pre-configured with:

- **Store setup** in `src/store/store.ts`
- **Example counter slice** in `src/store/slices/counterSlice.ts` (replace with rental-specific slices)
- **Redux Provider** wrapping the entire app in `src/index.tsx`

### Rental App State Management Examples

Perfect for managing:
- **Properties** - Listings, search filters, property details
- **Bookings** - Reservations, availability calendar, booking history
- **Users** - Authentication, profiles, preferences
- **UI State** - Modals, filters, loading states

### Using Redux in Components

```typescript
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@/store/store';
import { increment, decrement } from '@/store/slices/counterSlice';

export const MyComponent: React.FC = () => {
  const count = useSelector((state: RootState) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => dispatch(increment())}>+</button>
      <button onClick={() => dispatch(decrement())}>-</button>
    </div>
  );
};
```

### Adding New Slices

1. Create a new slice in `src/store/slices/mySlice.ts`
2. Add the reducer to `src/store/store.ts`
3. Use `useSelector` and `useDispatch` in components

See the `Counter` component (`src/components/Counter.tsx`) for a working example.

## 🛣️ React Router Configuration

This template includes **React Router v6** for client-side routing. It's pre-configured with:

- **BrowserRouter** wrapping the app in `src/index.tsx`
- **Example pages** in `src/pages/` (HomePage, AboutPage, NotFoundPage)
- **Routes and navigation** in `src/app.tsx`

### Creating Routes

```typescript
import { Routes, Route, Link } from 'react-router-dom';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';

export const App: React.FC = () => {
  return (
    <div>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
      </nav>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
      </Routes>
    </div>
  );
};
```

### Using useNavigate for Programmatic Navigation

```typescript
import { useNavigate } from 'react-router-dom';

export const MyComponent: React.FC = () => {
  const navigate = useNavigate();
  return (
    <button onClick={() => navigate('/about')}>Go to About</button>
  );
};
```

## 📚 Resources & Best Practices

For key insights from building this project template, including configuration gotchas, dependency management, and modern React practices, see **[RESOURCES.md](./RESOURCES.md)**.

## 📄 License

ISC

---

## 🚀 Next Steps for Rental App

1. **Create Redux Slices** for properties, bookings, and users
2. **Build Components** like PropertyCard, BookingForm, SearchFilters
3. **Add Routes** for property listings, detail pages, booking flow
4. **Integrate API** for fetching rental data and handling bookings
5. **Add Authentication** for landlords and tenants
6. **Implement Search & Filters** for property discovery

---

**Happy Coding! 🎉**
