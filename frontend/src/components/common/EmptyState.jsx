// Centered "nothing here" card with optional icon and action button
import React from 'react';

export default function EmptyState({
  icon,
  title,
  message,
  actionLabel,
  onAction,
  actionVariant = 'btn-secondary',
  style,
}) {
  return (
    <div className="surface-card" style={{ textAlign: 'center', padding: '48px 24px', ...style }}>
      {icon && <div style={{ marginBottom: 10 }}>{icon}</div>}
      <h3 style={{ fontSize: 18, marginBottom: 6 }}>{title}</h3>
      {message && (
        <p style={{ color: 'var(--ink-500)', maxWidth: 440, margin: '0 auto 16px' }}>{message}</p>
      )}
      {actionLabel && (
        <button type="button" className={`btn ${actionVariant}`} onClick={onAction}>
          {actionLabel}
        </button>
      )}
    </div>
  );
}
