import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="resq-listings-section">
      <div className="resq-container">
        <div className="resq-empty-state">
          <h1 className="resq-empty-title">Page not found</h1>
          <p className="resq-empty-desc">
            The page you are looking for does not exist or has moved.
          </p>
          <Link to="/" className="resq-btn-outline">
            Back to Home
          </Link>
        </div>
      </div>
    </section>
  );
}
