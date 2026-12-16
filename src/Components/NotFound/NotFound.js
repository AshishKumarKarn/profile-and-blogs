import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="page wrap">
      <h1>Page not found</h1>
      <p>The link may be old or mistyped.</p>
      <Link className="btn" to="/">Go to the home page</Link>
    </div>
  );
}
