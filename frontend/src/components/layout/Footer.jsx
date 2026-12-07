import { Link } from "react-router-dom";

export default function Footer({ onOfferFood, onOpenAuth }) {
  return (
    <footer className="resq-footer">
      <div className="resq-container">
        <div className="resq-footer-grid">
          <div className="resq-footer-brand">
            <span className="resq-footer-logo">ResQPlate</span>
            <p className="resq-footer-mission">
              Connecting local restaurants, bakeries, and event organizers who have safe surplus food with registered community organizations and neighbors for direct pickup.
            </p>
          </div>

          <div className="resq-footer-col">
            <h4 className="resq-footer-heading">Platform</h4>
            <ul className="resq-footer-links">
              <li><Link to="/food" className="resq-footer-link">Browse Surplus Food</Link></li>
              <li><Link to="/#how-it-works" className="resq-footer-link">How Pickup Works</Link></li>
              <li><Link to="/#safety-standards" className="resq-footer-link">Safety Principles</Link></li>
              <li><Link to="/#community-impact" className="resq-footer-link">Pilot Impact Data</Link></li>
            </ul>
          </div>

          <div className="resq-footer-col">
            <h4 className="resq-footer-heading">For Providers</h4>
            <ul className="resq-footer-links">
              <li><button type="button" className="resq-footer-link" onClick={onOfferFood}>List Food Item</button></li>
              <li><button type="button" className="resq-footer-link" onClick={onOpenAuth}>Kitchen Registration</button></li>
              <li><Link to="/#safety-standards" className="resq-footer-link">Food Safety Guide</Link></li>
              <li><Link to="/#safety-standards" className="resq-footer-link">Container Protocols</Link></li>
            </ul>
          </div>

          <div className="resq-footer-col">
            <h4 className="resq-footer-heading">Project Info</h4>
            <p className="resq-footer-project-text">
              Academic capstone project. Built with React, Vite, Node.js, Express and MongoDB, running in Docker.
            </p>
          </div>
        </div>

        <div className="resq-footer-bottom">
          <span>© {new Date().getFullYear()} ResQPlate Initiative. Community food rescue demonstration.</span>
          <span>Not a food delivery service · Direct pickup and donation model</span>
        </div>
      </div>
    </footer>
  );
}
