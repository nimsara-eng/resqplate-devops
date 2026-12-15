// Dark card describing the cloud + CI/CD stack
import React from 'react';

export default function StackStatusCard() {
  return (
    <div className="surface-card" style={{ background: 'var(--forest-950)', color: '#ECFDF5' }}>
      <div
        className="mono"
        style={{ fontSize: 11, color: '#34D399', marginBottom: 6, fontWeight: 600 }}
      >
        ● PRODUCTION PIPELINE TELEMETRY
      </div>
      <h3 style={{ fontSize: 16, color: '#FFFFFF', marginBottom: 8 }}>
        Cloud & CI/CD Stack Status
      </h3>
      <div style={{ fontSize: 12.5, color: '#CBD5E1', display: 'grid', gap: 6 }}>
        <div>
          <strong>Frontend:</strong> React 19 + Vite Static Bundle on Nginx 1.27 Container
        </div>
        <div>
          <strong>Backend & DB:</strong> Node.js + Express 5 + Mongoose · MongoDB 8
        </div>
        <div>
          <strong>CI/CD & Host:</strong> Jenkins (Rootless Docker Agent) → Terraform Azure Ubuntu VM
          (Korea Central)
        </div>
      </div>
    </div>
  );
}
