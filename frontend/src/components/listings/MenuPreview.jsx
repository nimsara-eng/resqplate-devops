// "What's in each pack" box: first few dishes + "+N more" link
import React from 'react';
import { Utensils } from 'lucide-react';

const ellipsis = { overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' };

export default function MenuPreview({ items = [], limit = 3, onShowMore }) {
  if (items.length === 0) return null;
  const preview = items.slice(0, limit);

  return (
    <div className="menu-breakdown-box">
      <div className="menu-breakdown-title">
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
          <Utensils size={11} />
          What’s in each pack
        </span>
        {items.length > limit && (
          <button
            type="button"
            onClick={onShowMore}
            style={{
              fontSize: 11,
              fontWeight: 700,
              color: 'var(--forest-900)',
              textDecoration: 'underline',
            }}
          >
            +{items.length - limit} more
          </button>
        )}
      </div>
      <div className="menu-items-grid">
        {preview.map((dish) => (
          <div key={dish.name} className="menu-item-row">
            <span style={ellipsis}>• {dish.name}</span>
            <span className="menu-item-qty">{dish.qty}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
