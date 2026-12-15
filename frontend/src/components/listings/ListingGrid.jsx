// Grid of ListingCards, or an empty message when nothing matches the filters
import React from 'react';
import EmptyState from '../common/EmptyState';
import ListingCard from './ListingCard';

export default function ListingGrid({ listings, nowMs, onInspectFood, onReserve, onResetFilters }) {
  if (listings.length === 0) {
    return (
      <EmptyState
        title="No surplus listings match these filters"
        message="Try expanding your Colombo distance radius or switching to All Surplus Food."
        actionLabel="Reset All Filters"
        onAction={onResetFilters}
      />
    );
  }

  return (
    <div className="listings-grid">
      {listings.map((listing, idx) => (
        <ListingCard
          key={listing._id}
          index={idx}
          listing={listing}
          nowMs={nowMs}
          onInspectFood={onInspectFood}
          onReserve={onReserve}
        />
      ))}
    </div>
  );
}
