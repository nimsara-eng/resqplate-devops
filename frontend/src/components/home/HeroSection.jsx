// Top of the home page: headline, call-to-action buttons, live metrics and the food photo carousel
import React from 'react';
import { ArrowRight, PlusCircle } from 'lucide-react';
import HeroFoodCarousel from './HeroFoodCarousel';

export default function HeroSection({ totalAvailablePortions, onPostSurplus, onSelectCategory }) {
  return (
    <section className="hero-section">
      <div className="container hero-grid">
        <div className="reveal-up">
          <div className="hero-eyebrow">
            <span className="live-dot" />
            <span>Surplus Food Rescue Platform · Greater Colombo</span>
          </div>

          <h1 className="hero-title">
            Turn Colombo’s surplus food into{' '}
            <span className="hero-title-accent">shared community meals.</span>
          </h1>

          <p className="hero-subtitle">
            Restaurants, hotels, bakeries, and supermarkets post fresh end-of-day surplus with
            itemized menus. Nearby NGOs, community kitchens, and families inspect what’s offered,
            reserve portions free of charge, and pick them up on time.
          </p>

          <div className="hero-cta-row">
            <a href="#live-marketplace" className="btn btn-primary btn-lg">
              <span>Browse Live Menus</span>
              <ArrowRight size={17} />
            </a>
            <button type="button" className="btn btn-secondary btn-lg" onClick={onPostSurplus}>
              <PlusCircle size={17} color="#16A34A" />
              <span>Post Surplus as a Donor</span>
            </button>
          </div>

          <div className="hero-metrics">
            <div>
              <div className="metric-value tabular">{totalAvailablePortions}</div>
              <div className="metric-label">Portions ready right now</div>
            </div>
            <div>
              <div className="metric-value tabular">68+</div>
              <div className="metric-label">Colombo hotels, bakeries &amp; NGOs</div>
            </div>
            <div>
              <div className="metric-value tabular">&lt; 35m</div>
              <div className="metric-label">Median pickup turnaround</div>
            </div>
          </div>
        </div>

        {/* Right Visual Card: Animated Generated Food Photography Carousel */}
        <HeroFoodCarousel onSelectCategory={onSelectCategory} />
      </div>
    </section>
  );
}
