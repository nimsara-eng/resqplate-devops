import { useState } from "react";
import Modal from "../common/Modal";
import Alert from "../common/Alert";
import { donationsApi } from "../../api/client";
import { useAuth } from "../../context/AuthContext";
import { formatDeadline, getListingImage } from "../../constants/listings";

export default function ListingDetailsModal({ listing, onClose, onReserved, onRequireLogin }) {
  const { user, token } = useAuth();
  const [reservationCode, setReservationCode] = useState("");
  const [error, setError] = useState("");
  const [reserving, setReserving] = useState(false);

  if (!listing) {
    return null;
  }

  const providerName = listing.provider?.name || "Local kitchen";
  const deadline = formatDeadline(listing.pickupDeadline);

  const handleReserve = async () => {
    setError("");
    setReserving(true);

    try {
      const { reservation } = await donationsApi.reserve(listing._id, token);
      setReservationCode(reservation.code);
      onReserved(listing._id);
    } catch (reserveError) {
      setError(reserveError.message);
    } finally {
      setReserving(false);
    }
  };

  let reserveArea;
  if (reservationCode) {
    reserveArea = (
      <div className="resq-pass-box" role="status">
        <div className="resq-pass-label">✓ Pickup Pass Reserved</div>
        <div className="resq-pass-code">{reservationCode}</div>
        <div className="resq-pass-note">
          Present this code at {providerName} before {deadline.toLowerCase()}.
        </div>
      </div>
    );
  } else if (!user) {
    reserveArea = (
      <button type="button" className="resq-btn-primary resq-btn-block" onClick={onRequireLogin}>
        Log In to Reserve This Food
      </button>
    );
  } else if (user.role !== "receiver") {
    reserveArea = (
      <div className="resq-modal-notice-box">
        Only community receiver accounts can reserve food. You are logged in as a {user.role}.
      </div>
    );
  } else {
    reserveArea = (
      <button
        type="button"
        className="resq-btn-primary resq-btn-block"
        onClick={handleReserve}
        disabled={reserving}
      >
        {reserving ? "Reserving..." : "Reserve & Generate Pickup Pass"}
      </button>
    );
  }

  return (
    <Modal isOpen onClose={onClose} title="Pickup & Package Details" className="modal--wide">
      <div className="resq-modal-body">
        <img src={getListingImage(listing)} alt="" className="resq-modal-img" />

        <div>
          <h3 className="resq-detail-title">{listing.foodName}</h3>
          <div className="resq-detail-sub">
            Offered by <strong>{providerName}</strong>
          </div>
        </div>

        <div className="resq-detail-grid">
          <div className="resq-detail-box">
            <div className="resq-detail-box-label">Quantity Available</div>
            <div>~{listing.quantity} portions{listing.description ? ` · ${listing.description}` : ""}</div>
          </div>
          <div className="resq-detail-box">
            <div className="resq-detail-box-label">Collection Window</div>
            <div>{deadline}</div>
          </div>
        </div>

        <div>
          <div className="resq-detail-label">Exact Pickup Location & Door Access:</div>
          <p className="resq-detail-text">
            {listing.pickupLocation}
            {listing.neighborhood ? `, ${listing.neighborhood}` : ""}
            {listing.pickupInstructions && (
              <>
                <br />
                <em>{listing.pickupInstructions}</em>
              </>
            )}
          </p>
        </div>

        {listing.storageCondition && (
          <div>
            <div className="resq-detail-label">Storage & Handling Condition:</div>
            <p className="resq-detail-text">{listing.storageCondition}</p>
          </div>
        )}

        <div>
          <div className="resq-detail-label">Disclosed Allergens:</div>
          {listing.allergens?.length ? (
            <ul className="resq-allergen-list">
              {listing.allergens.map((allergen) => (
                <li key={allergen} className="resq-allergen-tag">{allergen}</li>
              ))}
            </ul>
          ) : (
            <p className="resq-detail-text">None disclosed. Ask the kitchen if unsure.</p>
          )}
        </div>

        <Alert message={error} type="error" />

        {reserveArea}
      </div>
    </Modal>
  );
}
