// Thin dark strip on top: live impact text and API status
import React from 'react';

export default function StatusRibbon({ dataSource }) {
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
        </div>
      </div>
    </div>
  );
}
