// Bordered tile with a small icon label and a bold value
import React from 'react';

export default function InfoTile({ icon, label, children }) {
  return (
    <div
      style={{
        padding: '11px 13px',
        borderRadius: 12,
        border: '1px solid var(--border-subtle)',
        fontSize: 12.5,
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 6,
          color: 'var(--ink-500)',
          marginBottom: 3,
        }}
      >
        {icon}
        <span>{label}</span>
      </div>
      <div style={{ fontWeight: 700 }}>{children}</div>
    </div>
  );
}
