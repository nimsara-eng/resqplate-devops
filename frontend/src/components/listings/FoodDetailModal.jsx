// Popup with the full menu, freshness, allergens and pickup point of one listing
import React from 'react';
import {
  X,
  BadgeCheck,
  Utensils,
  Thermometer,
  Clock,
  Package,
  Flame,
  AlertCircle,
  ShieldCheck,
  MapPin,
  ArrowUpRight,
} from 'lucide-react';
import Modal from '../common/Modal';
import InfoTile from '../common/InfoTile';
import IconText from '../common/IconText';
import AnimatedFoodMedia from './AnimatedFoodMedia';

export default function FoodDetailModal({ listing, onClose, onProceedToReserve }) {
  if (!listing) return null;

  return (
    <Modal
      onClose={onClose}
      labelledBy="food-detail-title"
      wide
      style={{ padding: 0, overflow: 'hidden' }}
    >
      {/* Top Animated Food Photo Header */}
      <div
        style={{
          position: 'relative',
          height: 210,
          borderBottom: '1px solid var(--border-subtle)',
        }}
      >
        <AnimatedFoodMedia category={listing.category} alt={listing.title} height={210} />

        <div
          style={{
            position: 'absolute',
            top: 14,
            left: 16,
            right: 16,
            zIndex: 3,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <span className="glass-pill">
            <Thermometer size={13} color="#16A34A" />
            <span>{listing.temperature || 'Fresh Kitchen Surplus'}</span>
          </span>

          <button
            type="button"
            onClick={onClose}
            className="glass-pill"
            style={{ padding: '6px 10px' }}
            aria-label="Close food details"
          >
            <X size={16} />
          </button>
        </div>

        <div style={{ position: 'absolute', bottom: 12, left: 16, zIndex: 3 }}>
          <span className="glass-pill">
            <span>{listing.donorType || 'Partner Kitchen'}</span>
            <span>·</span>
            <span>{listing.area}</span>
          </span>
        </div>
      </div>

      {/* Detailed Food Content */}
      <div
        style={{ padding: '22px 26px 26px', maxHeight: 'calc(92vh - 210px)', overflowY: 'auto' }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
          <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--emerald-600)' }}>
            {listing.donorName}
          </span>
          {listing.verifiedDonor && <BadgeCheck size={16} color="#16A34A" />}
        </div>

        <h2 id="food-detail-title" style={{ fontSize: 22, marginBottom: 12 }}>
          {listing.title}
        </h2>

        {/* Exact Menu Items Breakdown */}
        <div
          style={{
            background: 'var(--bg-canvas)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 14,
            padding: '14px 16px',
            marginBottom: 18,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 7,
              fontSize: 12.5,
              fontWeight: 800,
              color: 'var(--forest-900)',
              textTransform: 'uppercase',
              letterSpacing: '0.03em',
              marginBottom: 10,
            }}
          >
            <Utensils size={14} color="#16A34A" />
            <span>What’s Inside Each Rescued Portion</span>
          </div>

          {listing.itemsIncluded && listing.itemsIncluded.length > 0 ? (
            <div style={{ display: 'grid', gap: 8 }}>
              {listing.itemsIncluded.map((dish) => (
                <div
                  key={dish.name}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    paddingBottom: 7,
                    borderBottom: '1px dashed var(--border-subtle)',
                    fontSize: 13.5,
                  }}
                >
                  <span style={{ fontWeight: 600, color: 'var(--ink-900)' }}>{dish.name}</span>
                  <span className="pill pill-emerald mono" style={{ fontSize: 11 }}>
                    {dish.qty}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p style={{ fontSize: 13.5, color: 'var(--ink-700)' }}>
              Assorted freshly prepared surplus portions packed by {listing.donorName}.
            </p>
          )}
        </div>

        {/* Freshness, Packaging & Spice Specs Grid */}
        <div className="form-grid-2" style={{ marginBottom: 16 }}>
          <InfoTile icon={<Clock size={13} color="#16A34A" />} label="Prepared & Safe Window">
            Prepared: {listing.preparedAt || 'Today'} · Best by: {listing.bestBefore || 'Tonight'}
          </InfoTile>
          <InfoTile icon={<Package size={13} color="#16A34A" />} label="Packaging Format">
            {listing.packaging || 'Food-Grade Sealed Containers'}
          </InfoTile>
          <InfoTile icon={<Flame size={13} color="#D97706" />} label="Flavour / Spice Profile">
            {listing.spiceLevel || 'Balanced Sri Lankan Seasoning'}
          </InfoTile>
          <InfoTile
            icon={<AlertCircle size={13} color="#D97706" />}
            label="Allergen & Dietary Info"
          >
            {listing.allergens?.join(' · ') || 'Check at pickup counter'}
          </InfoTile>
        </div>

        {/* Hygiene & Address Note */}
        <div
          style={{
            background: 'var(--emerald-50)',
            border: '1px solid #BBF7D0',
            borderRadius: 12,
            padding: '11px 14px',
            fontSize: 12.5,
            color: 'var(--forest-900)',
            display: 'grid',
            gap: 6,
            marginBottom: 20,
          }}
        >
          <IconText icon={<ShieldCheck size={15} color="#16A34A" />}>
            <strong>Kitchen Food-Safety Note:</strong> {listing.hygieneNote}
          </IconText>
          <IconText icon={<MapPin size={15} color="#16A34A" />}>
            <strong>Pickup Point:</strong> {listing.address} ({listing.pickupWindowLabel})
          </IconText>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
          }}
        >
          <div>
            <div className="tabular" style={{ fontWeight: 800, fontSize: 16 }}>
              {listing.portionsLeft} of {listing.totalPortions} portions left
            </div>
            <div style={{ fontSize: 12, color: 'var(--ink-500)' }}>
              Free community rescue · NGOs &amp; individuals welcome
            </div>
          </div>

          <div style={{ display: 'flex', gap: 10 }}>
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Close
            </button>
            <button
              type="button"
              className="btn btn-primary"
              disabled={listing.portionsLeft <= 0}
              onClick={() => {
                onClose();
                onProceedToReserve(listing);
              }}
            >
              <span>Reserve Portions</span>
              <ArrowUpRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </Modal>
  );
}
