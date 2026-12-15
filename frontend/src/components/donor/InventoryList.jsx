// Donor's "Live Surplus Inventory" list with a Close button per listing
import React from 'react';
import { CheckCircle2, Trash2 } from 'lucide-react';

export default function InventoryList({ listings, onCloseListing, limit = 5 }) {
  return (
    <div className="surface-card reveal-up" style={{ '--delay': '190ms' }}>
      <h3 style={{ fontSize: 17, marginBottom: 12 }}>Live Surplus Inventory</h3>
      <div style={{ display: 'grid', gap: 10 }}>
        {listings.slice(0, limit).map((item) => (
          <div
            key={item._id}
            style={{
              padding: '11px 12px',
              borderRadius: 12,
              background: 'var(--bg-canvas)',
              border: '1px solid var(--border-subtle)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 10,
            }}
          >
            <div style={{ minWidth: 0 }}>
              <div
                style={{
                  fontWeight: 700,
                  fontSize: 13.5,
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {item.title}
              </div>
              <div style={{ fontSize: 12, color: 'var(--ink-500)' }} className="tabular">
                {item.donorName} · {item.portionsLeft}/{item.totalPortions} left
              </div>
            </div>

            {item.portionsLeft > 0 ? (
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => onCloseListing(item._id)}
                title="Mark window closed"
              >
                <Trash2 size={13} />
                <span>Close</span>
              </button>
            ) : (
              <span className="pill pill-neutral">
                <CheckCircle2 size={12} color="#16A34A" />
                Rescued
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
