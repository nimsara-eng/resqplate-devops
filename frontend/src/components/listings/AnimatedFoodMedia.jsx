// Food photo with steam / sparkle animation, picked by category
import React, { useState } from 'react';

const CATEGORY_IMAGES = {
  'rice-curry': '/images/rice-curry.jpg',
  bakery: '/images/bakery.jpg',
  buffet: '/images/buffet.jpg',
  'hoppers-kottu': '/images/hoppers-kottu.jpg',
  produce: '/images/produce.jpg',
  hero: '/images/hero-rescue.jpg',
};

const HOT_CATEGORIES = new Set(['rice-curry', 'buffet', 'hoppers-kottu']);

function getCategoryImageSrc(category) {
  return CATEGORY_IMAGES[category] || CATEGORY_IMAGES['rice-curry'];
}

export default function AnimatedFoodMedia({
  category,
  alt = 'Fresh surplus meal',
  height = 156,
  kenBurns = true,
}) {
  const [loaded, setLoaded] = useState(false);
  const src = getCategoryImageSrc(category);
  const isHot = HOT_CATEGORIES.has(category);

  return (
    <div className="anim-food-stage" style={{ height }}>
      {!loaded && <div className="food-img-skeleton" />}

      <img
        src={src}
        alt={alt}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        className={`anim-food-img ${loaded ? 'is-loaded' : ''} ${
          kenBurns ? 'ken-burns-ambient' : ''
        }`}
      />

      {/* Soft cinematic vignette for crisp badge contrast */}
      <div className="anim-food-vignette" />

      {/* Glossy hover light-sheen sweep */}
      <div className="anim-food-sheen" aria-hidden="true" />

      {/* Animated Steam Wisps (Hot Meals) or Freshness Sparkles (Bakery/Produce) */}
      {isHot ? (
        <svg className="anim-steam-overlay" viewBox="0 0 240 90" fill="none" aria-hidden="true">
          <path
            className="steam-wisp wisp-1"
            d="M68 78 C60 58, 78 44, 68 22"
            stroke="rgba(255,255,255,0.68)"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            className="steam-wisp wisp-2"
            d="M122 82 C114 60, 132 42, 122 18"
            stroke="rgba(255,255,255,0.62)"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path
            className="steam-wisp wisp-3"
            d="M174 76 C166 56, 184 42, 174 22"
            stroke="rgba(255,255,255,0.58)"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        </svg>
      ) : (
        <div className="anim-sparkle-overlay" aria-hidden="true">
          <span className="sparkle-dot s-1" />
          <span className="sparkle-dot s-2" />
          <span className="sparkle-dot s-3" />
        </div>
      )}
    </div>
  );
}
