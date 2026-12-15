// Step 1 of reserving: choose receiver type, portions and contact details
import React, { useState } from 'react';
import { Building2, User, MapPin, Clock, ShieldCheck, X } from 'lucide-react';
import ChoiceCard from '../common/ChoiceCard';
import FormField from '../common/FormField';
import IconText from '../common/IconText';
import PortionStepper from './PortionStepper';

export default function ReserveForm({
  listing,
  currentUser,
  onClose,
  onConfirmReservation,
  onReserved,
}) {
  const defaultType = currentUser?.receiverType === 'individual' ? 'individual' : 'ngo';
  const [receiverType, setReceiverType] = useState(defaultType);
  // Live backend reserves the whole donation in one go
  const wholeDonation = Boolean(listing.fromApi);
  const [portions, setPortions] = useState(
    wholeDonation
      ? listing.portionsLeft
      : Math.min(
          listing.portionsLeft,
          defaultType === 'ngo' ? Math.min(10, listing.portionsLeft) : 2,
        ),
  );
  const [receiverName, setReceiverName] = useState(
    currentUser?.name || 'Voice of Colombo Community Kitchen',
  );
  const [phone, setPhone] = useState('+94 77 412 8900');
  const [agreed, setAgreed] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const maxAllowed =
    wholeDonation || receiverType === 'ngo'
      ? listing.portionsLeft
      : Math.min(listing.portionsLeft, listing.maxPerIndividual || 5);

  const handleTypeSwitch = (type) => {
    setReceiverType(type);
    const nextMax =
      wholeDonation || type === 'ngo'
        ? listing.portionsLeft
        : Math.min(listing.portionsLeft, listing.maxPerIndividual || 5);
    if (portions > nextMax) {
      setPortions(nextMax);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!agreed || portions < 1) return;
    setSubmitting(true);
    const created = await onConfirmReservation(listing._id, {
      listingTitle: listing.title,
      donorName: listing.donorName,
      area: listing.area,
      address: listing.address,
      pickupWindowLabel: listing.pickupWindowLabel,
      portions,
      receiverName,
      receiverType,
      phone,
    });
    setSubmitting(false);
    if (created) onReserved(created);
  };

  return (
    <form onSubmit={handleSubmit}>
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          gap: 12,
          marginBottom: 18,
        }}
      >
        <div>
          <span className="pill pill-emerald" style={{ marginBottom: 8 }}>
            Instant Zero-Cost Rescue
          </span>
          <h2 id="reserve-dialog-title" style={{ fontSize: 21 }}>
            Reserve Surplus Portions
          </h2>
          <p style={{ fontSize: 13.5, color: 'var(--ink-500)', marginTop: 3 }}>
            {listing.donorName} · {listing.area}
          </p>
        </div>
        <button type="button" className="btn btn-ghost btn-sm" onClick={onClose}>
          <X size={18} />
        </button>
      </div>

      {/* Receiver Category Toggle */}
      <label className="form-label">Collecting As</label>
      <div className="form-grid-2" style={{ marginBottom: 16 }}>
        <ChoiceCard
          selected={receiverType === 'ngo'}
          onSelect={() => handleTypeSwitch('ngo')}
          icon={<Building2 size={16} color="#0B3B24" />}
          title="NGO / Charity Kitchen"
          description={`Bulk rescue up to ${listing.portionsLeft} portions`}
        />
        <ChoiceCard
          selected={receiverType === 'individual'}
          onSelect={() => handleTypeSwitch('individual')}
          icon={<User size={16} color="#0B3B24" />}
          title="Individual / Household"
          description={`Up to ${Math.min(listing.portionsLeft, listing.maxPerIndividual || 5)} portions`}
        />
      </div>

      <PortionStepper
        value={portions}
        min={1}
        max={maxAllowed}
        locked={wholeDonation}
        onChange={setPortions}
        note={
          wholeDonation
            ? 'This donation is reserved as one full pack'
            : `${listing.portionsLeft - portions} portions will remain for others`
        }
      />

      {/* Collector Info */}
      <div className="form-grid-2" style={{ marginBottom: 14 }}>
        <FormField label="Collector / Organization Name">
          <input
            type="text"
            className="input-field"
            required
            value={receiverName}
            onChange={(e) => setReceiverName(e.target.value)}
          />
        </FormField>
        <FormField label="Contact Mobile (Sri Lanka)">
          <input
            type="tel"
            className="input-field"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </FormField>
      </div>

      {/* Pickup Details Summary */}
      <div
        style={{
          background: '#F0FDF4',
          border: '1px solid #BBF7D0',
          borderRadius: 12,
          padding: 12,
          fontSize: 12.5,
          color: 'var(--forest-900)',
          marginBottom: 16,
          display: 'grid',
          gap: 6,
        }}
      >
        <IconText icon={<MapPin size={14} />}>
          <strong>Pickup Location:</strong> {listing.address}
        </IconText>
        <IconText icon={<Clock size={14} />}>
          <strong>Pickup Window:</strong> Today, {listing.pickupWindowLabel} (Unclaimed portions
          auto-release 15m before close)
        </IconText>
      </div>

      <label
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          gap: 9,
          fontSize: 12.5,
          color: 'var(--ink-700)',
          marginBottom: 20,
          cursor: 'pointer',
        }}
      >
        <input
          type="checkbox"
          checked={agreed}
          onChange={(e) => setAgreed(e.target.checked)}
          style={{ marginTop: 3, accentColor: '#0B3B24' }}
        />
        <span>
          I confirm I will arrive within the pickup window and follow food-safety handling
          guidelines (never for resale).
        </span>
      </label>

      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
        <button type="button" className="btn btn-secondary" onClick={onClose}>
          Cancel
        </button>
        <button type="submit" className="btn btn-primary" disabled={submitting || !agreed}>
          <ShieldCheck size={16} />
          <span>{submitting ? 'Reserving...' : `Confirm ${portions} Portions`}</span>
        </button>
      </div>
    </form>
  );
}
