import React from 'react';
import { Link } from 'react-router-dom';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="page">
      <h2>404 - Page Not Found</h2>
      <p>The page you&apos;re looking for doesn&apos;t exist.</p>
      <nav>
        <Link to="/">Back to Home</Link>
      </nav>
    </div>
  );
};

export default NotFoundPage;
