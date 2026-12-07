import { CATEGORIES, NEIGHBORHOODS } from "../../constants/listings";

export default function ListingFilters({ filters, onChange, onClear }) {
  const { search, neighborhood, category, urgentOnly } = filters;
  const hasActiveFilters = search || neighborhood !== "All" || category !== "All" || urgentOnly;

  const update = (field, value) => onChange({ ...filters, [field]: value });

  return (
    <div className="resq-search-card">
      <div className="resq-search-row">
        <div className="resq-input-group">
          <label htmlFor="listing-search" className="resq-visually-hidden">
            Search food listings
          </label>
          <input
            id="listing-search"
            type="search"
            value={search}
            onChange={(e) => update("search", e.target.value)}
            placeholder="Search by food, kitchen, area or allergen..."
            className="resq-input resq-input--plain"
          />
        </div>

        <div className="resq-input-group">
          <label htmlFor="listing-neighborhood" className="resq-visually-hidden">
            Pickup neighborhood
          </label>
          <select
            id="listing-neighborhood"
            value={neighborhood}
            onChange={(e) => update("neighborhood", e.target.value)}
            className="resq-select resq-select--plain"
          >
            <option value="All">All Pickup Neighborhoods</option>
            {NEIGHBORHOODS.map((name) => (
              <option key={name} value={name}>{name}</option>
            ))}
          </select>
        </div>

        <button
          type="button"
          className={`resq-tab-btn resq-urgent-toggle ${urgentOnly ? "active" : ""}`}
          onClick={() => update("urgentOnly", !urgentOnly)}
          aria-pressed={urgentOnly}
        >
          {urgentOnly ? "✓ Pickup Within 2 Hrs" : "Expiring Soon"}
        </button>
      </div>

      <div className="resq-filter-tabs" role="group" aria-label="Food category">
        <span className="resq-filter-label">Food Category:</span>
        {["All", ...CATEGORIES].map((name) => (
          <button
            key={name}
            type="button"
            className={`resq-tab-btn ${category === name ? "active" : ""}`}
            onClick={() => update("category", name)}
            aria-pressed={category === name}
          >
            {name === "All" ? "All Categories" : name}
          </button>
        ))}

        {hasActiveFilters && (
          <button type="button" onClick={onClear} className="resq-clear-btn">
            Reset all filters
          </button>
        )}
      </div>
    </div>
  );
}
