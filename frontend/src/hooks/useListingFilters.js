// Search, area, distance, category and sort filters for the marketplace
import { useMemo, useState } from 'react';

const DEFAULTS = {
  search: '',
  area: 'all',
  maxDistance: 10,
  category: 'all',
  sortBy: 'closing-soon',
};

function matchesSearch(item, query) {
  const q = query.toLowerCase();
  return (
    item.title.toLowerCase().includes(q) ||
    item.donorName.toLowerCase().includes(q) ||
    item.area.toLowerCase().includes(q) ||
    item.dietaryTags?.some((t) => t.toLowerCase().includes(q)) ||
    item.itemsIncluded?.some((d) => d.name.toLowerCase().includes(q))
  );
}

const SORTERS = {
  nearest: (a, b) => (a.distanceKm || 0) - (b.distanceKm || 0),
  'most-portions': (a, b) => b.portionsLeft - a.portionsLeft,
  'closing-soon': (a, b) => new Date(a.expiresAt).getTime() - new Date(b.expiresAt).getTime(),
};

export default function useListingFilters(listings) {
  const [filters, setFilters] = useState(DEFAULTS);

  const setFilter = (key, value) => setFilters((prev) => ({ ...prev, [key]: value }));
  const resetFilters = () => setFilters(DEFAULTS);

  const filteredListings = useMemo(() => {
    const { search, area, maxDistance, category, sortBy } = filters;
    return listings
      .filter((item) => {
        if (area !== 'all' && item.area !== area) return false;
        if (category !== 'all' && item.category !== category) return false;
        if (Number(item.distanceKm || 0) > Number(maxDistance)) return false;
        if (search.trim() && !matchesSearch(item, search)) return false;
        return true;
      })
      .sort(SORTERS[sortBy] || SORTERS['closing-soon']);
  }, [listings, filters]);

  return { filters, setFilter, resetFilters, filteredListings };
}
