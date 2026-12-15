// Search box, area / distance / sort dropdowns and category chips above the listings
import React from 'react';
import { MapPin, Search, SlidersHorizontal } from 'lucide-react';
import ChipGroup from '../common/ChipGroup';
import { COLOMBO_ZONES, FOOD_CATEGORIES } from '../../data/colomboData';

export default function ListingFilters({ filters, setFilter }) {
  return (
    <div className="filter-panel">
      <div className="filter-top-row">
        <div className="input-wrap">
          <Search size={16} className="input-icon" />
          <input
            type="search"
            className="input-field with-icon"
            placeholder="Search polos, kottu, fish roll, biriyani, sourdough, vegan..."
            value={filters.search}
            onChange={(e) => setFilter('search', e.target.value)}
          />
        </div>

        <div className="input-wrap">
          <MapPin size={16} className="input-icon" />
          <select
            className="select-field"
            style={{ paddingLeft: 36 }}
            value={filters.area}
            onChange={(e) => setFilter('area', e.target.value)}
            aria-label="Filter by Colombo Area"
          >
            {COLOMBO_ZONES.map((z) => (
              <option key={z.id} value={z.id}>
                {z.label}
              </option>
            ))}
          </select>
        </div>

        <select
          className="select-field tabular"
          value={filters.maxDistance}
          onChange={(e) => setFilter('maxDistance', Number(e.target.value))}
          aria-label="Filter by Maximum Distance"
        >
          <option value={2}>Within 2 km</option>
          <option value={4}>Within 4 km</option>
          <option value={6}>Within 6 km</option>
          <option value={10}>Within 10 km (All Metro)</option>
        </select>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <SlidersHorizontal size={15} color="#52685C" />
          <select
            className="select-field"
            value={filters.sortBy}
            onChange={(e) => setFilter('sortBy', e.target.value)}
            aria-label="Sort listings"
          >
            <option value="closing-soon">Closing Soonest</option>
            <option value="nearest">Nearest Distance</option>
            <option value="most-portions">Most Portions Left</option>
          </select>
        </div>
      </div>

      <ChipGroup
        options={FOOD_CATEGORIES}
        value={filters.category}
        onChange={(id) => setFilter('category', id)}
      />
    </div>
  );
}
