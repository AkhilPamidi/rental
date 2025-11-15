import React from 'react';
import { Link } from 'react-router-dom';

export const HomePage: React.FC = () => {
  return (
    <div className="page">
      <h2>Home Page</h2>
      <p>Welcome to the React Router example!</p>
      <nav>
        <Link to="/about">Go to About</Link>
      </nav>
    </div>
  );
};

export default HomePage;
