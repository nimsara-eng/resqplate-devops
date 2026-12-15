// Home / "Browse Surplus" tab: hero, food categories, how it works, live marketplace
import React from 'react';
import HeroSection from '../components/home/HeroSection';
import FoodShowcaseSection from '../components/home/FoodShowcaseSection';
import HowItWorksStrip from '../components/home/HowItWorksStrip';
import LiveMarketplace, { MARKETPLACE_ID } from '../components/listings/LiveMarketplace';
import useListingFilters from '../hooks/useListingFilters';

const scrollToMarketplace = () =>
  document.getElementById(MARKETPLACE_ID)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

export default function ExplorePage({
  listings,
  totalAvailablePortions,
  nowMs,
  onInspectFood,
  onReserve,
  onPostSurplus,
}) {
  const { filters, setFilter, resetFilters, filteredListings } = useListingFilters(listings);

  const selectCategoryAndScroll = (categoryId) => {
    setFilter('category', categoryId);
    scrollToMarketplace();
  };

  return (
    <main>
      <HeroSection
        totalAvailablePortions={totalAvailablePortions}
        onPostSurplus={onPostSurplus}
        onSelectCategory={selectCategoryAndScroll}
      />

      <FoodShowcaseSection
        listings={listings}
        selectedCategory={filters.category}
        onSelectCategory={selectCategoryAndScroll}
        onClearCategory={() => setFilter('category', 'all')}
      />

      <HowItWorksStrip />

      <LiveMarketplace
        filteredListings={filteredListings}
        filters={filters}
        setFilter={setFilter}
        resetFilters={resetFilters}
        nowMs={nowMs}
        onInspectFood={onInspectFood}
        onReserve={onReserve}
      />
    </main>
  );
}
