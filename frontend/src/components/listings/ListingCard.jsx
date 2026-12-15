// One food listing card in the marketplace grid
import React from 'react';
import {
  BadgeCheck,
  Clock,
  MapPin,
  Navigation,
  Thermometer,
  Eye,
  ArrowUpRight,
} from 'lucide-react';
import AnimatedFoodMedia from './AnimatedFoodMedia';
import MenuPreview from './MenuPreview';
import PortionMeter from './PortionMeter';
import { getTimeRemainingInfo } from '../../utils/time';

export default function ListingCard({ listing, index = 0, nowMs, onReserve, onInspectFood }) {
  const timeInfo = getTimeRemainingInfo(listing.expiresAt, nowMs);

  const isLowStock = listing.portionsLeft > 0 && listing.portionsLeft <= 6;
  const isSoldOut = listing.portionsLeft <= 0 || timeInfo.urgency === 'expired';

  const urgencyClass =
    timeInfo.urgency === 'critical'
      ? 'pill-coral'
      : timeInfo.urgency === 'soon'
        ? 'pill-amber'
        : 'pill-emerald';

  return (
    <article
      className="listing-card reveal-up"
      style={{ '--delay': `${Math.min(index * 60, 360)}ms` }}
    >
      {/* Top Animated Generated Food Photography Banner */}
      <div
        className="listing-banner-wrap"
        onClick={() => onInspectFood(listing)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') onInspectFood(listing);
        }}
        aria-label={`Inspect menu items for ${listing.title}`}
      >
        <AnimatedFoodMedia category={listing.category} alt={listing.title} height={164} />

        <div className="banner-overlay-top" style={{ zIndex: 3 }}>
          <span className="glass-pill">
            <Thermometer size={12} color="#16A34A" />
            <span>{listing.temperature || 'Fresh Surplus'}</span>
          </span>

          <span
            className={`pill tabular ${urgencyClass}`}
            style={{ boxShadow: 'var(--shadow-xs)' }}
          >
            <Clock size={12} />
            {timeInfo.label}
          </span>
        </div>

        <div className="banner-overlay-bottom" style={{ zIndex: 3 }}>
          <span className="glass-pill mono" style={{ fontSize: 10.5 }}>
            {listing.area}
          </span>
          <span className="glass-pill" style={{ fontSize: 11, color: 'var(--emerald-600)' }}>
            <Eye size={12} />
            <span>See Full Menu</span>
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="listing-body">
        <div style={{ display: 'grid', gap: 11 }}>
          <div>
            <div className="donor-meta">
              <span
                style={{
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}
              >
                {listing.donorName}
              </span>
              {listing.verifiedDonor && (
                <BadgeCheck
                  size={15}
                  color="#16A34A"
                  style={{ flexShrink: 0 }}
                  title="Food-Safety Verified Donor"
                />
              )}
              {listing.preparedAt && (
                <span style={{ marginLeft: 'auto', fontSize: 11.5, color: 'var(--ink-400)' }}>
                  {listing.preparedAt}
                </span>
              )}
            </div>

            <h3 className="listing-title">{listing.title}</h3>
          </div>

          <MenuPreview items={listing.itemsIncluded} onShowMore={() => onInspectFood(listing)} />

          {/* Dietary & Allergen Pills */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
            {listing.dietaryTags?.map((tag) => (
              <span key={tag} className="pill pill-neutral" style={{ fontSize: 11 }}>
                {tag}
              </span>
            ))}
          </div>

          <PortionMeter
            portionsLeft={listing.portionsLeft}
            totalPortions={listing.totalPortions}
            isSoldOut={isSoldOut}
            isLowStock={isLowStock}
            isUrgent={timeInfo.urgency === 'critical'}
          />

          {/* Location & Distance */}
          <div className="listing-meta-grid">
            <div className="meta-item" title={listing.address}>
              <MapPin size={14} color="#52685C" style={{ flexShrink: 0 }} />
              <span>{listing.address}</span>
            </div>
            <div className="meta-item">
              <Navigation size={14} color="#16A34A" style={{ flexShrink: 0 }} />
              <span className="tabular">
                {listing.distanceKm} km · {listing.pickupWindowLabel}
              </span>
            </div>
          </div>
        </div>

        {/* Footer Action */}
        <div className="listing-card-footer">
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => onInspectFood(listing)}
          >
            <Eye size={14} />
            <span>Food Info</span>
          </button>

          <button
            type="button"
            className={`btn btn-sm ${isSoldOut ? 'btn-secondary' : 'btn-primary'}`}
            style={{ padding: '8px 15px' }}
            disabled={isSoldOut}
            onClick={() => onReserve(listing)}
          >
            <span>{isSoldOut ? 'Claimed' : 'Reserve Portions'}</span>
            {!isSoldOut && <ArrowUpRight size={15} />}
          </button>
        </div>
      </div>
    </article>
  );
}
