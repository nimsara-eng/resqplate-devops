// "Live Surplus Menus Near You" section: filters + listing grid + optional radar map
import React, { useState } from 'react';
import { LayoutGrid, Map } from 'lucide-react';
import ListingFilters from './ListingFilters';
import ListingGrid from './ListingGrid';
import ColomboRadarMap from './ColomboRadarMap';

export const MARKETPLACE_ID = 'live-marketplace';

export default function LiveMarketplace({
  filteredListings,
  filters,
  setFilter,
  resetFilters,
  nowMs,
  onInspectFood,
  onReserve,
}) {
  const [showRadarMap, setShowRadarMap] = useState(true);

  return (
    <section id={MARKETPLACE_ID} className="section-block">
      <div className="container">
        <div className="section-header">
          <div>
            <h2 style={{ fontSize: 28 }}>Live Surplus Menus Near You</h2>
            <p style={{ color: 'var(--ink-500)', marginTop: 4 }}>
              Showing <strong className="tabular">{filteredListings.length}</strong> verified food
              rescue listings across Colombo — click any platter to inspect dishes
            </p>
          </div>

          <button
            type="button"
            className={`btn btn-sm ${showRadarMap ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setShowRadarMap((v) => !v)}
          >
            {showRadarMap ? <LayoutGrid size={14} /> : <Map size={14} />}
            <span>{showRadarMap ? 'Hide Radar Map' : 'Show Colombo Radar'}</span>
          </button>
        </div>

        <ListingFilters filters={filters} setFilter={setFilter} />

        <div className={showRadarMap ? 'marketplace-split' : ''}>
          <ListingGrid
            listings={filteredListings}
            nowMs={nowMs}
            onInspectFood={onInspectFood}
            onReserve={onReserve}
            onResetFilters={resetFilters}
          />

          {showRadarMap && (
            <ColomboRadarMap
              listings={filteredListings}
              selectedArea={filters.area}
              onSelectArea={(area) => setFilter('area', area)}
              onReserveListing={onInspectFood}
            />
          )}
        </div>
      </div>
    </section>
  );
}
