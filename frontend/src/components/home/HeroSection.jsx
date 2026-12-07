import { Link } from "react-router-dom";
import { HERO_IMAGE } from "../../constants/listings";

export default function HeroSection({ onOfferFood }) {
  return (
    <section className="resq-hero" aria-labelledby="hero-heading">
      <div className="resq-container">
        <div className="resq-hero-grid">
          <div className="resq-hero-content">
            <div className="resq-editorial-tag">
              <span aria-hidden="true" />
              Direct Community Food Rescue
            </div>
            <h1 id="hero-heading" className="resq-hero-title">
              Good food belongs on tables, not in waste bins 567.
            </h1>
            <p className="resq-hero-desc">
              ResQPlate connects local bakeries, restaurants, and event kitchens with registered community organizations and neighbors for timely, organized surplus food pickup.
            </p>

            <div className="resq-hero-trust">
              <div className="resq-hero-trust-item">
                <span>🛡️ Free Community Pickup</span>
              </div>
              <div className="resq-hero-trust-item">
                <span>🏢 Verified Kitchen Donors</span>
              </div>
              <div className="resq-hero-trust-item">
                <span>🤝 Zero Delivery Fees</span>
              </div>
            </div>

            <div className="resq-hero-actions">
              <Link to="/food" className="resq-btn-saffron">
                Browse Today's Surplus
              </Link>
              <button type="button" className="resq-btn-outline" onClick={onOfferFood}>
                List Surplus from Your Kitchen
              </button>
            </div>
          </div>

          <div className="resq-hero-media-wrapper">
            <div className="resq-hero-media-card">
              <img
                src={HERO_IMAGE}
                alt="Freshly baked artisanal margherita pizzas in boxes ready for community pickup"
                className="resq-hero-img"
              />
              <div className="resq-hero-media-caption">
                <div>
                  <div className="resq-hero-media-title">
                    Stone & Hearth Oven Co. · Downtown
                  </div>
                  <div className="resq-hero-media-sub">
                    6 Artisanal Pizzas prepped for community collection
                  </div>
                </div>
                <span className="resq-hero-prototype-badge">
                  Illustrative Listing
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
