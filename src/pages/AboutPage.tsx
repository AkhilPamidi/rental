import React from 'react';
import { Link } from 'react-router-dom';

export const AboutPage: React.FC = () => {
  return (
    <div className="page">
      <h2>About Page</h2>
      <p>This is a sample about page using React Router v6.</p>
      <nav>
        <Link to="/">Back to Home</Link>
      </nav>
    </div>
  );
};

export default AboutPage;
