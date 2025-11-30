import React from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="page">
      <div className="card">
        <h2>Page Not Found</h2>
        <p>
          The page you’re looking for does not exist. Use the navigation above
          or go back home.
        </p>
        <Link to="/" className="btn btn-secondary">
          Back to Home
        </Link>
      </div>
    </section>
  );
}
