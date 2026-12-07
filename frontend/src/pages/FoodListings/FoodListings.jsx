import { useEffect, useMemo, useState } from "react";
import { donationsApi } from "../../api/client";
import Alert from "../../components/common/Alert";
import Loader from "../../components/common/Loader";
import ListingFilters from "../../components/listings/ListingFilters";
import ListingCard from "../../components/listings/ListingCard";
import ListingDetailsModal from "../../components/listings/ListingDetailsModal";
import { isUrgent } from "../../constants/listings";

const DEFAULT_FILTERS = {
  search: "",
  neighborhood: "All",
  category: "All",
  urgentOnly: false
};

function matchesFilters(listing, { search, neighborhood, category, urgentOnly }) {
  const query = search.trim().toLowerCase();
  const searchable = [
    listing.foodName,
    listing.provider?.name,
    listing.neighborhood,
    listing.pickupLocation,
    ...(listing.allergens || [])
  ];

  const matchesSearch =
    !query || searchable.some((value) => value?.toLowerCase().includes(query));
  const matchesNeighborhood = neighborhood === "All" || listing.neighborhood === neighborhood;
  const matchesCategory = category === "All" || listing.category === category;
  const matchesUrgency = !urgentOnly || isUrgent(listing);

  return matchesSearch && matchesNeighborhood && matchesCategory && matchesUrgency;
}

export default function FoodListings({ refreshKey, onRequireLogin }) {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [selectedListing, setSelectedListing] = useState(null);
  const [retryCount, setRetryCount] = useState(0);

  // Load on page open, after a new listing is published, and when "Try Again" is clicked
  useEffect(() => {
    let cancelled = false;

    donationsApi
      .list()
      .then((data) => {
        if (cancelled) return;
        setListings(data);
        setError("");
      })
      .catch((loadError) => {
        if (!cancelled) setError(loadError.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [refreshKey, retryCount]);

  const retryLoading = () => {
    setLoading(true);
    setError("");
    setRetryCount((count) => count + 1);
  };

  const filteredListings = useMemo(
    () => listings.filter((listing) => matchesFilters(listing, filters)),
    [listings, filters]
  );

  const clearFilters = () => setFilters(DEFAULT_FILTERS);

  const handleReserved = (id) => {
    setListings((current) => current.filter((listing) => listing._id !== id));
  };

  let results;
  if (loading) {
    results = <Loader text="Loading available food..." className="resq-listings-status" />;
  } else if (error) {
    results = (
      <div className="resq-empty-state">
        <Alert message={error} type="error" />
        <button type="button" onClick={retryLoading} className="resq-btn-outline">
          Try Again
        </button>
      </div>
    );
  } else if (filteredListings.length === 0) {
    results = (
      <div className="resq-empty-state">
        <h3 className="resq-empty-title">
          {listings.length === 0 ? "No surplus food available right now" : "No matching surplus listings found"}
        </h3>
        <p className="resq-empty-desc">
          {listings.length === 0
            ? "Kitchens post surplus food throughout the day. Please check back soon."
            : "Try clearing your search keyword or switching your pickup neighborhood to see available community donations."}
        </p>
        {listings.length > 0 && (
          <button type="button" onClick={clearFilters} className="resq-btn-outline">
            View All Available Food
          </button>
        )}
      </div>
    );
  } else {
    results = (
      <div className="resq-listings-grid">
        {filteredListings.map((listing) => (
          <ListingCard key={listing._id} listing={listing} onViewDetails={setSelectedListing} />
        ))}
      </div>
    );
  }

  return (
    <>
      <section id="find-food" className="resq-search-section">
        <div className="resq-container">
          <h1 className="resq-page-title">Find Surplus Food</h1>

          <ListingFilters filters={filters} onChange={setFilters} onClear={clearFilters} />

          {!loading && !error && (
            <div className="resq-results-meta" aria-live="polite">
              <span>
                Showing <strong className="resq-results-count">{filteredListings.length}</strong> available rescue packages
              </span>
            </div>
          )}
        </div>
      </section>

      <section className="resq-listings-section">
        <div className="resq-container">{results}</div>
      </section>

      {selectedListing && (
        <ListingDetailsModal
          key={selectedListing._id}
          listing={selectedListing}
          onClose={() => setSelectedListing(null)}
          onReserved={handleReserved}
          onRequireLogin={() => {
            setSelectedListing(null);
            onRequireLogin("Log in with a community receiver account to reserve food.");
          }}
        />
      )}
    </>
  );
}
