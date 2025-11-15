import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import NotFoundPage from './pages/NotFoundPage';
import Counter from './components/Counter';

const App: React.FC = () => {
  return (
    <div className="app">
      <header className="app-header">
        <h1>React + TypeScript + Webpack + Redux + Router</h1>
        <nav className="app-nav">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
        </nav>
      </header>

      <main className="app-main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
        <Counter />
      </main>
    </div>
  );
};

export default App;
