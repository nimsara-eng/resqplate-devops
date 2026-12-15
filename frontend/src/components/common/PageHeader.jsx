// Page title block: small pill, big heading, subtitle and optional right-side actions
import React from 'react';

export default function PageHeader({ eyebrow, title, subtitle, actions, className = '' }) {
  return (
    <div className={`section-header ${className}`}>
      <div>
        {eyebrow && (
          <span className="pill pill-emerald" style={{ marginBottom: 8 }}>
            {eyebrow}
          </span>
        )}
        <h1 style={{ fontSize: 30 }}>{title}</h1>
        {subtitle && <p style={{ color: 'var(--ink-500)', marginTop: 4 }}>{subtitle}</p>}
      </div>
      {actions && <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>{actions}</div>}
    </div>
  );
}
