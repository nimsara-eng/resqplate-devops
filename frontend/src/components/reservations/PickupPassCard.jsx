// Active pickup pass in "My Pickups": QR, counter code, address and "Mark Picked Up"
import React from 'react';
import { CheckCircle2, Clock, MapPin } from 'lucide-react';
import IconText from '../common/IconText';
import { PickupQrCodeSvg } from '../illustrations/Illustrations';

export default function PickupPassCard({ reservation: res, onMarkCollected }) {
  return (
    <div className="surface-card" style={{ display: 'grid', gap: 16 }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          gap: 12,
        }}
      >
        <div>
          <span className="pill pill-emerald" style={{ marginBottom: 6 }}>
            Ready for Pickup · {res.portions} Portions
          </span>
          <h3 style={{ fontSize: 17 }}>{res.listingTitle}</h3>
          <p style={{ fontSize: 13, color: 'var(--ink-500)', marginTop: 2 }}>
            {res.donorName} ({res.area})
          </p>
        </div>
        <PickupQrCodeSvg code={res.code} />
      </div>

      <div
        style={{
          background: 'var(--bg-canvas)',
          border: '1px solid var(--border-subtle)',
          borderRadius: 12,
          padding: '10px 14px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <span style={{ fontSize: 12, color: 'var(--ink-500)', fontWeight: 600 }}>COUNTER CODE</span>
        <span className="mono" style={{ fontSize: 18, fontWeight: 700 }}>
          {res.code}
        </span>
      </div>

      <div style={{ fontSize: 13, color: 'var(--ink-700)', display: 'grid', gap: 5 }}>
        <IconText icon={<MapPin size={14} color="#16A34A" />}>{res.address}</IconText>
        <IconText icon={<Clock size={14} color="#D97706" />}>
          Pickup Window: {res.pickupWindowLabel}
        </IconText>
      </div>

      <button type="button" className="btn btn-emerald" onClick={() => onMarkCollected(res._id)}>
        <CheckCircle2 size={16} />
        <span>Mark Picked Up at Counter</span>
      </button>
    </div>
  );
}
