// Clickable cards showing each food category and how many portions are live
import React from 'react';
import { Utensils, Flame, ArrowDownRight } from 'lucide-react';
import { FOOD_SHOWCASE_TYPES } from '../../data/colomboData';
import AnimatedFoodMedia from '../listings/AnimatedFoodMedia';

export default function FoodShowcaseSection({
  listings,
  selectedCategory,
  onSelectCategory,
  onClearCategory,
}) {
  const getPortionsByCategory = (catId) =>
    listings
      .filter((item) => item.category === catId && item.portionsLeft > 0)
      .reduce((sum, item) => sum + item.portionsLeft, 0);

  return (
    <section className="food-showcase-section" aria-labelledby="food-types-heading">
      <div className="container">
        <div className="section-header" style={{ marginBottom: 20 }}>
          <div>
            <span className="pill pill-emerald" style={{ marginBottom: 8 }}>
              <Utensils size={12} />
              <span>Transparent Meal Standards</span>
            </span>
            <h2 id="food-types-heading" style={{ fontSize: 27 }}>
              What Types of Food Are Offered on ResQPlate?
            </h2>
            <p style={{ color: 'var(--ink-500)', marginTop: 4, maxWidth: 660 }}>
              Every listing shows exact dishes, portion weights, preparation times, and allergen
              details—click any category below to filter live Colombo pickups.
            </p>
          </div>

          {selectedCategory !== 'all' && (
            <button type="button" className="btn btn-secondary btn-sm" onClick={onClearCategory}>
              Show All Food Categories
            </button>
          )}
        </div>

        <div className="food-showcase-grid">
          {FOOD_SHOWCASE_TYPES.map((type, idx) => {
            const livePortions = getPortionsByCategory(type.id);
            const isSelected = selectedCategory === type.id;

            return (
              <button
                key={type.id}
                type="button"
                className={`food-showcase-card reveal-up ${isSelected ? 'selected' : ''}`}
                style={{ '--delay': `${idx * 65}ms` }}
                onClick={() => onSelectCategory(isSelected ? 'all' : type.id)}
              >
                <div className="food-showcase-art">
                  <AnimatedFoodMedia category={type.id} alt={type.title} height={116} />
                  <span
                    className="glass-pill"
                    style={{
                      position: 'absolute',
                      top: 8,
                      left: 8,
                      zIndex: 3,
                      fontSize: 10.5,
                      padding: '3px 8px',
                    }}
                  >
                    <Flame size={11} color={type.accent} />
                    {type.tempBadge}
                  </span>
                </div>

                <div className="food-showcase-body">
                  <div>
                    <div
                      style={{
                        fontSize: 14.5,
                        fontWeight: 800,
                        color: 'var(--forest-950)',
                        fontFamily: 'var(--font-display)',
                      }}
                    >
                      {type.title}
                    </div>
                    <div style={{ fontSize: 11.5, color: 'var(--ink-500)', marginTop: 1 }}>
                      {type.donorSources}
                    </div>
                  </div>

                  <ul className="food-sample-list">
                    {type.sampleItems.map((dish) => (
                      <li key={dish}>
                        <span className="food-sample-dot" />
                        <span>{dish}</span>
                      </li>
                    ))}
                  </ul>

                  <div
                    style={{
                      marginTop: 'auto',
                      paddingTop: 8,
                      borderTop: '1px solid var(--border-subtle)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      fontSize: 11.5,
                      fontWeight: 700,
                      color: livePortions > 0 ? 'var(--emerald-600)' : 'var(--ink-400)',
                    }}
                  >
                    <span className="tabular">
                      {livePortions > 0 ? `${livePortions} portions live` : 'Check back later'}
                    </span>
                    <ArrowDownRight size={14} />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
