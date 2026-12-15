// Rotating food photo carousel on the right side of the hero
import React, { useEffect, useState } from 'react';
import { Flame, HeartHandshake, Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';

const HERO_SLIDES = [
  {
    id: 'hero',
    label: 'Overview',
    src: '/images/hero-rescue.jpg',
    badge: 'Colombo Surplus Spread',
    title: 'Sealed Eco-Packs Ready for Rescue',
    meta: 'Hotels, Bakeries & Supermarkets · Rs. 0 Free Pickup',
    zone: 'Colombo 01–07',
  },
  {
    id: 'rice-curry',
    label: 'Rice & Curry',
    src: '/images/rice-curry.jpg',
    badge: 'Hot Packed · 62°C',
    title: 'Red Rice, Polos Ambula, Parippu & Pol Sambol',
    meta: '18 biodegradable meal boxes · Upali’s Kitchen',
    zone: 'Colombo 07',
  },
  {
    id: 'buffet',
    label: 'Buffet',
    src: '/images/buffet.jpg',
    badge: '5-Star Hotel Reserve',
    title: 'Saffron Basmati Biriyani & Ceylon Chicken Curry',
    meta: '26 untouched banquet portions · Cinnamon Grand',
    zone: 'Colombo 03',
  },
  {
    id: 'bakery',
    label: 'Bakery',
    src: '/images/bakery.jpg',
    badge: 'Baked This Afternoon',
    title: 'Fish Rolls, Elawalu Roti, Croissants & Sourdough',
    meta: 'Individual kraft packs · Perera & Sons / The Fab',
    zone: 'Colombo 04 & 05',
  },
  {
    id: 'hoppers-kottu',
    label: 'Hoppers & Kottu',
    src: '/images/hoppers-kottu.jpg',
    badge: 'Evening Dinner Parcel',
    title: 'Red String Hoppers, Kiri Hodi & Roast Veg Kottu',
    meta: '13 foil thermal parcels · Green Cabin',
    zone: 'Colombo 06',
  },
  {
    id: 'produce',
    label: 'Produce',
    src: '/images/produce.jpg',
    badge: 'Chilled 5°C Crate',
    title: 'Upcountry Carrots, Gotukola, Ripe Fruit & Bread',
    meta: '29 NGO kitchen shares · Keells Super',
    zone: 'Rajagiriya',
  },
];

export default function HeroFoodCarousel({ onSelectCategory }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return undefined;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4200);
    return () => clearInterval(timer);
  }, [paused]);

  const current = HERO_SLIDES[activeIdx];

  return (
    <div
      className="hero-visual-card reveal-up"
      style={{ '--delay': '120ms' }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Top Bar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 12,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span className="pill pill-emerald">
            <Sparkles size={12} />
            <span>Live Colombo Menus</span>
          </span>
          <span className="mono" style={{ fontSize: 11, color: 'var(--ink-500)' }}>
            {activeIdx + 1} / {HERO_SLIDES.length}
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <button
            type="button"
            className="carousel-nav-btn"
            onClick={() =>
              setActiveIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
            }
            aria-label="Previous food photo"
          >
            <ChevronLeft size={15} />
          </button>
          <button
            type="button"
            className="carousel-nav-btn"
            onClick={() => setActiveIdx((prev) => (prev + 1) % HERO_SLIDES.length)}
            aria-label="Next food photo"
          >
            <ChevronRight size={15} />
          </button>
        </div>
      </div>

      {/* Animated Ken Burns Showcase Frame */}
      <div className="hero-carousel-viewport">
        {HERO_SLIDES.map((slide, index) => (
          <img
            key={slide.id}
            src={slide.src}
            alt={slide.title}
            className={`hero-carousel-img ${index === activeIdx ? 'active' : ''}`}
          />
        ))}

        <div className="hero-carousel-gradient" />

        {/* Floating Animated Top Badge */}
        <div
          className="glass-pill anim-float-slow"
          style={{ position: 'absolute', top: 12, left: 12, zIndex: 3 }}
        >
          <Flame size={13} color="#16A34A" />
          <span>{current.badge}</span>
        </div>

        <div
          className="glass-pill mono anim-float-delayed"
          style={{ position: 'absolute', top: 12, right: 12, zIndex: 3, fontSize: 11 }}
        >
          {current.zone}
        </div>

        {/* Bottom Caption Inside Photo */}
        <div className="hero-carousel-caption" key={current.id}>
          <div style={{ fontSize: 16.5, fontWeight: 800, color: '#FFFFFF', lineHeight: 1.25 }}>
            {current.title}
          </div>
          <div style={{ fontSize: 12.5, color: 'rgba(255,255,255,0.86)', marginTop: 3 }}>
            {current.meta}
          </div>
        </div>
      </div>

      {/* Interactive Dish Thumbnail / Pill Selector */}
      <div className="hero-carousel-dots" role="tablist" aria-label="Preview rescued food types">
        {HERO_SLIDES.map((slide, idx) => (
          <button
            key={slide.id}
            type="button"
            role="tab"
            aria-selected={idx === activeIdx}
            className={`hero-dot-pill ${idx === activeIdx ? 'active' : ''}`}
            onClick={() => {
              setActiveIdx(idx);
              if (slide.id !== 'hero' && onSelectCategory) {
                onSelectCategory(slide.id);
              }
            }}
          >
            {slide.label}
          </button>
        ))}
      </div>

      {/* Live Dispatch Ticker Below Carousel */}
      <div
        style={{
          marginTop: 12,
          padding: '11px 14px',
          borderRadius: 12,
          background: 'var(--bg-canvas)',
          border: '1px solid var(--border-subtle)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <HeartHandshake size={19} color="#16A34A" />
          <div style={{ fontSize: 12.5 }}>
            <strong>Verified Food Safety:</strong> Every meal pack lists preparation time, holding
            temp &amp; ingredients
          </div>
        </div>
      </div>
    </div>
  );
}
