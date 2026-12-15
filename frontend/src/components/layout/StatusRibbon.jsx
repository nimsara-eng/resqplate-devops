// Thin dark strip on top: live impact text, API status, "Preview as" role buttons
import React from 'react';

const PREVIEW_ROLES = ['receiver', 'donor', 'admin'];

export default function StatusRibbon({ dataSource, currentRole, onPreviewAs }) {
  return (
    <div className="status-ribbon">
      <div className="container status-ribbon-inner">
        <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
          <span className="live-dot" />
          <span>
            <strong>Colombo Rescue Network Live:</strong>{' '}
            <span className="tabular">1,420 meals</span> saved across 10 zones this week ·{' '}
            <span className="tabular">3,550 kg CO₂e</span> prevented
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span className="mono" style={{ fontSize: 11, opacity: 0.85 }}>
            {dataSource === 'api' ? '● API CONNECTED' : '● DEMO MODE · API OFFLINE'}
          </span>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 4,
              background: 'rgba(255,255,255,0.1)',
              padding: '2px 8px',
              borderRadius: 999,
              fontSize: 11.5,
            }}
          >
            <span style={{ opacity: 0.78 }}>Preview as:</span>
            {PREVIEW_ROLES.map((role) => (
              <button
                key={role}
                type="button"
                onClick={() => onPreviewAs(role)}
                style={{
                  color: currentRole === role ? '#072918' : '#ECFDF5',
                  background: currentRole === role ? '#34D399' : 'transparent',
                  fontWeight: 700,
                  fontSize: 11,
                  padding: '2px 7px',
                  borderRadius: 999,
                  textTransform: 'capitalize',
                }}
              >
                {role}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
