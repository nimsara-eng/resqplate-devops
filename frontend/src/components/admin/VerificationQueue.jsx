// Partner onboarding queue: approve or hold new donors / NGOs
import React from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';

function VerificationRow({ item, onDecision }) {
  return (
    <div
      style={{
        padding: 14,
        borderRadius: 12,
        background: 'var(--bg-canvas)',
        border: '1px solid var(--border-subtle)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 12,
        flexWrap: 'wrap',
      }}
    >
      <div>
        <div style={{ fontWeight: 700, fontSize: 14.5 }}>{item.orgName}</div>
        <div style={{ fontSize: 12.5, color: 'var(--ink-500)', marginTop: 2 }}>
          {item.role} · {item.zone} ·{' '}
          <span className="mono" style={{ fontSize: 11.5 }}>
            {item.regNumber}
          </span>
        </div>
      </div>

      {item.status === 'pending' ? (
        <div style={{ display: 'flex', gap: 8 }}>
          <button
            type="button"
            className="btn btn-emerald btn-sm"
            onClick={() => onDecision(item.id, 'approved')}
          >
            <CheckCircle2 size={14} />
            <span>Approve</span>
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => onDecision(item.id, 'rejected')}
          >
            <XCircle size={14} />
            <span>Hold</span>
          </button>
        </div>
      ) : (
        <span className={`pill ${item.status === 'approved' ? 'pill-emerald' : 'pill-coral'}`}>
          {item.status === 'approved' ? 'Verified Partner' : 'On Hold'}
        </span>
      )}
    </div>
  );
}

export default function VerificationQueue({ queue, onDecision }) {
  return (
    <div className="surface-card">
      <h2 style={{ fontSize: 19, marginBottom: 4 }}>Partner Onboarding Queue</h2>
      <p style={{ fontSize: 13, color: 'var(--ink-500)', marginBottom: 16 }}>
        Approve food donors (PHI food-safety & BRN) and charity receivers for bulk claim caps.
      </p>

      <div style={{ display: 'grid', gap: 12 }}>
        {queue.map((item) => (
          <VerificationRow key={item.id} item={item} onDecision={onDecision} />
        ))}
      </div>
    </div>
  );
}
