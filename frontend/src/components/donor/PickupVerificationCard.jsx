// Donor counter check: type the receiver's pickup code to confirm handover
import React, { useState } from 'react';
import { QrCode } from 'lucide-react';
import Alert from '../common/Alert';

export default function PickupVerificationCard({ reservations, onVerifyPickupCode }) {
  const [verifyInput, setVerifyInput] = useState('');
  const [verifyFeedback, setVerifyFeedback] = useState(null);
  const expected = reservations.filter((r) => r.status === 'reserved');

  const handleCodeCheck = (e) => {
    e.preventDefault();
    if (!verifyInput.trim()) return;
    const result = onVerifyPickupCode(verifyInput.trim().toUpperCase());
    setVerifyFeedback(result);
    if (result.ok) setVerifyInput('');
  };

  return (
    <div className="surface-card reveal-up" style={{ '--delay': '150ms' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
        <QrCode size={18} color="#16A34A" />
        <h3 style={{ fontSize: 17 }}>Counter Pickup Verification</h3>
      </div>
      <p style={{ fontSize: 12.5, color: 'var(--ink-500)', marginBottom: 12 }}>
        Enter the receiver’s <strong>RQP-XXXX</strong> pickup code to confirm handover.
      </p>

      <form onSubmit={handleCodeCheck} style={{ display: 'flex', gap: 8 }}>
        <input
          type="text"
          className="input-field mono"
          placeholder="e.g. RQP-4829"
          value={verifyInput}
          onChange={(e) => setVerifyInput(e.target.value)}
        />
        <button type="submit" className="btn btn-emerald">
          Verify
        </button>
      </form>

      {verifyFeedback && (
        <Alert
          tone={verifyFeedback.ok ? 'success' : 'error'}
          style={{ marginTop: 10, fontSize: 12.5, fontWeight: 600 }}
        >
          {verifyFeedback.message}
        </Alert>
      )}

      {expected.length > 0 && (
        <div style={{ marginTop: 14 }}>
          <div
            style={{
              fontSize: 11.5,
              fontWeight: 700,
              color: 'var(--ink-500)',
              marginBottom: 6,
            }}
          >
            EXPECTED ARRIVALS ({expected.length})
          </div>
          <div style={{ display: 'grid', gap: 6 }}>
            {expected.map((r) => (
              <div
                key={r._id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '8px 10px',
                  background: 'var(--bg-canvas)',
                  borderRadius: 9,
                  border: '1px solid var(--border-subtle)',
                  fontSize: 12.5,
                }}
              >
                <div>
                  <strong>{r.receiverName}</strong> · {r.portions} portions
                </div>
                <button
                  type="button"
                  className="pill pill-emerald mono"
                  onClick={() => setVerifyInput(r.code)}
                  title="Click to autofill code"
                >
                  {r.code}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
