// Big selectable option button (e.g. "Food Receiver" / "Food Donor")
import React from 'react';

export default function ChoiceCard({ selected, onSelect, icon, title, description }) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      style={{
        padding: '12px 14px',
        borderRadius: 12,
        textAlign: 'left',
        border: selected ? '2px solid var(--forest-900)' : '1px solid var(--border-subtle)',
        background: selected ? 'var(--emerald-50)' : 'var(--bg-canvas)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontWeight: 700 }}>
        {icon}
        <span>{title}</span>
      </div>
      {description && (
        <div style={{ fontSize: 12, color: 'var(--ink-500)', marginTop: 3 }}>{description}</div>
      )}
    </button>
  );
}
