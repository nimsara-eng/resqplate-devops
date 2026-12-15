// One finished pickup in the "Completed Pickups" list
import React from 'react';
import { CheckCircle2 } from 'lucide-react';

export default function CompletedPickupRow({ reservation: res }) {
  return (
    <div
      className="surface-card"
      style={{
        padding: '14px 18px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: 12,
      }}
    >
      <div>
        <div style={{ fontWeight: 700 }}>{res.listingTitle}</div>
        <div style={{ fontSize: 12.5, color: 'var(--ink-500)' }}>
          {res.donorName} · {res.portions} portions · Code <span className="mono">{res.code}</span>
        </div>
      </div>
      <span className="pill pill-neutral">
        <CheckCircle2 size={13} color="#16A34A" />
        Collected
      </span>
    </div>
  );
}
