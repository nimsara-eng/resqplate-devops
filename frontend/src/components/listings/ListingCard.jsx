import { formatDeadline, getListingImage, isUrgent } from "../../constants/listings";

export default function ListingCard({ listing, onViewDetails }) {
  const urgent = isUrgent(listing);
  const providerName = listing.provider?.name || "Local kitchen";

  return (
    <article className="resq-card">
      <div className="resq-card-image-wrap">
        <img
          src={getListingImage(listing)}
          alt={`${listing.foodName} offered by ${providerName}`}
          className="resq-card-img"
          loading="lazy"
        />
        <div className={`resq-card-urgency-banner ${urgent ? "urgent" : ""}`}>
          <span>{urgent ? "⏰ Closing Soon" : "✓ Ready for Pickup"}</span>
        </div>
        <div className="resq-card-category-indicator">{listing.category}</div>
      </div>

      <div className="resq-card-body">
        <div className="resq-card-provider-row">
          <span className="resq-card-provider-name">{providerName}</span>
          {listing.neighborhood && <span>{listing.neighborhood}</span>}
        </div>

        <h2 className="resq-card-title">{listing.foodName}</h2>

        <div className="resq-card-meta-list">
          <div className="resq-card-meta-item">
            <span>📍 {listing.pickupLocation}</span>
          </div>
          <div className="resq-card-meta-item">
            <span>⏰ Deadline: {formatDeadline(listing.pickupDeadline)}</span>
          </div>
          {listing.description && (
            <div className="resq-card-meta-item">
              <span>📦 {listing.description}</span>
            </div>
          )}
        </div>

        <div className="resq-card-footer">
          <div className="resq-card-quantity">
            ~{listing.quantity} portions
          </div>
          <button type="button" className="resq-card-btn" onClick={() => onViewDetails(listing)}>
            View Pickup Details
          </button>
        </div>
      </div>
    </article>
  );
}
