import { useState } from "react";
import Modal from "../common/Modal";
import Alert from "../common/Alert";
import { donationsApi } from "../../api/client";
import { useAuth } from "../../context/AuthContext";
import { CATEGORIES, NEIGHBORHOODS, toDateTimeLocal } from "../../constants/listings";

const twoHoursFromNow = () => toDateTimeLocal(new Date(Date.now() + 2 * 60 * 60 * 1000));

const emptyForm = () => ({
  foodName: "",
  category: CATEGORIES[0],
  quantity: "",
  description: "",
  pickupLocation: "",
  neighborhood: NEIGHBORHOODS[0],
  pickupDeadline: twoHoursFromNow(),
  pickupInstructions: "",
  storageCondition: "",
  allergens: ""
});

function ListingForm({ onCreated, onCancel }) {
  const { token } = useAuth();
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    const deadline = new Date(form.pickupDeadline);
    if (Number.isNaN(deadline.getTime()) || deadline <= new Date()) {
      setError("Pickup deadline must be in the future.");
      return;
    }

    setSubmitting(true);
    try {
      const created = await donationsApi.create(
        {
          ...form,
          quantity: Number(form.quantity),
          pickupDeadline: deadline.toISOString(),
          allergens: form.allergens
            .split(",")
            .map((item) => item.trim())
            .filter(Boolean)
        },
        token
      );
      onCreated(created);
    } catch (submitError) {
      setError(submitError.message);
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="resq-modal-body">
      <div>
        <label htmlFor="new-food-name" className="resq-form-label">Food Package Title *</label>
        <input
          id="new-food-name"
          name="foodName"
          type="text"
          required
          placeholder="e.g. Fresh Ciabatta Loaves, Prepared Curry Trays"
          value={form.foodName}
          onChange={handleChange}
          className="resq-input resq-input--compact"
        />
      </div>

      <div className="resq-form-grid">
        <div>
          <label htmlFor="new-category" className="resq-form-label">Category</label>
          <select
            id="new-category"
            name="category"
            value={form.category}
            onChange={handleChange}
            className="resq-select resq-input--compact"
          >
            {CATEGORIES.map((name) => (
              <option key={name} value={name}>{name}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="new-quantity" className="resq-form-label">Portions (approx.) *</label>
          <input
            id="new-quantity"
            name="quantity"
            type="number"
            min="1"
            required
            placeholder="e.g. 12"
            value={form.quantity}
            onChange={handleChange}
            className="resq-input resq-input--compact"
          />
        </div>
      </div>

      <div>
        <label htmlFor="new-description" className="resq-form-label">Packaging Details</label>
        <input
          id="new-description"
          name="description"
          type="text"
          placeholder="e.g. 12 sealed containers, 5 kg"
          value={form.description}
          onChange={handleChange}
          className="resq-input resq-input--compact"
        />
      </div>

      <div className="resq-form-grid">
        <div>
          <label htmlFor="new-location" className="resq-form-label">Street Address *</label>
          <input
            id="new-location"
            name="pickupLocation"
            type="text"
            required
            placeholder="e.g. 500 Campus Center Dr"
            value={form.pickupLocation}
            onChange={handleChange}
            className="resq-input resq-input--compact"
          />
        </div>
        <div>
          <label htmlFor="new-neighborhood" className="resq-form-label">Neighborhood</label>
          <select
            id="new-neighborhood"
            name="neighborhood"
            value={form.neighborhood}
            onChange={handleChange}
            className="resq-select resq-input--compact"
          >
            {NEIGHBORHOODS.map((name) => (
              <option key={name} value={name}>{name}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="resq-form-grid">
        <div>
          <label htmlFor="new-deadline" className="resq-form-label">Pickup Deadline *</label>
          <input
            id="new-deadline"
            name="pickupDeadline"
            type="datetime-local"
            required
            min={toDateTimeLocal(new Date())}
            value={form.pickupDeadline}
            onChange={handleChange}
            className="resq-input resq-input--compact"
          />
        </div>
        <div>
          <label htmlFor="new-allergens" className="resq-form-label">Allergens (comma separated)</label>
          <input
            id="new-allergens"
            name="allergens"
            type="text"
            placeholder="e.g. Gluten, Dairy, Eggs"
            value={form.allergens}
            onChange={handleChange}
            className="resq-input resq-input--compact"
          />
        </div>
      </div>

      <div>
        <label htmlFor="new-storage" className="resq-form-label">Storage Condition</label>
        <input
          id="new-storage"
          name="storageCondition"
          type="text"
          placeholder="e.g. Refrigerated below 4°C"
          value={form.storageCondition}
          onChange={handleChange}
          className="resq-input resq-input--compact"
        />
      </div>

      <div>
        <label htmlFor="new-instructions" className="resq-form-label">Special Pickup Instructions</label>
        <textarea
          id="new-instructions"
          name="pickupInstructions"
          placeholder="e.g. Bring own tote bags. Knock on the delivery door."
          value={form.pickupInstructions}
          onChange={handleChange}
          rows={2}
          className="resq-textarea"
        />
      </div>

      <Alert message={error} type="error" />

      <div className="resq-form-actions">
        <button type="button" className="resq-btn-ghost" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="resq-btn-primary" disabled={submitting}>
          {submitting ? "Publishing..." : "Publish Listing"}
        </button>
      </div>
    </form>
  );
}

export default function CreateListingModal({ isOpen, onClose, onCreated, onRequireLogin }) {
  const { user } = useAuth();

  let content;
  if (!user) {
    content = (
      <div className="resq-modal-body">
        <p className="resq-detail-text">
          Log in with a food provider account to post surplus food for community pickup.
        </p>
        <button type="button" className="resq-btn-primary resq-btn-block" onClick={onRequireLogin}>
          Log In or Create a Provider Account
        </button>
      </div>
    );
  } else if (user.role !== "provider") {
    content = (
      <div className="resq-modal-body">
        <div className="resq-modal-notice-box">
          Only food provider accounts can post listings. You are logged in as a {user.role}.
          Log out and sign up with the "Food Provider" account type to list food.
        </div>
      </div>
    );
  } else {
    content = <ListingForm onCreated={onCreated} onCancel={onClose} />;
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Post Surplus Food for Community Pickup"
      className="modal--wide"
    >
      {content}
    </Modal>
  );
}
