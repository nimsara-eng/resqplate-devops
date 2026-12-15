// One-click "preview a role" buttons (no account, view only)
import React from 'react';
import { ShieldCheck } from 'lucide-react';

const BUTTONS = [
  { role: 'receiver', label: 'NGO Receiver' },
  { role: 'donor', label: 'Hotel Donor' },
  { role: 'admin', label: 'Platform Admin' },
];

export default function PreviewRoleButtons({ onPreview, disabled }) {
  return (
    <div style={{ marginTop: 18, paddingTop: 14, borderTop: '1px solid var(--border-subtle)' }}>
      <div
        style={{
          fontSize: 11.5,
          fontWeight: 700,
          color: 'var(--ink-500)',
          marginBottom: 8,
          display: 'flex',
          alignItems: 'center',
          gap: 6,
        }}
      >
        <ShieldCheck size={14} color="#16A34A" />
        <span>PREVIEW A ROLE (NO ACCOUNT, VIEW ONLY)</span>
      </div>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {BUTTONS.map((b) => (
          <button
            key={b.role}
            type="button"
            className="btn btn-secondary btn-sm"
            disabled={disabled}
            onClick={() => onPreview(b.role)}
          >
            {b.label}
          </button>
        ))}
      </div>
    </div>
  );
}
