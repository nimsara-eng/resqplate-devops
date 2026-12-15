// Step 2 of reserving: success screen with the pickup code and QR pass
import React, { useState } from 'react';
import { CheckCircle2, Copy } from 'lucide-react';
import { PickupQrCodeSvg } from '../illustrations/Illustrations';

export default function PickupPassConfirmation({ pass, onClose, onGoToPickups }) {
  const [copied, setCopied] = useState(false);

  const handleCopyCode = () => {
    if (!pass?.code) return;
    navigator.clipboard?.writeText(pass.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div>
      <div style={{ textAlign: 'center', marginBottom: 20 }}>
        <div
          style={{
            width: 48,
            height: 48,
            borderRadius: '50%',
            background: 'var(--emerald-100)',
            color: 'var(--emerald-600)',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: 10,
          }}
        >
          <CheckCircle2 size={26} />
        </div>
        <h2 style={{ fontSize: 22 }}>Pickup Pass Ready!</h2>
        <p style={{ fontSize: 13.5, color: 'var(--ink-500)', marginTop: 4 }}>
          Present this verification code at {pass.donorName}
        </p>
      </div>

      <div
        style={{
          background: 'var(--bg-canvas)',
          border: '1px dashed var(--border-strong)',
          borderRadius: 16,
          padding: 18,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
          marginBottom: 18,
        }}
      >
        <div>
          <div style={{ fontSize: 11.5, color: 'var(--ink-500)', fontWeight: 600 }}>
            PICKUP VERIFICATION CODE
          </div>
          <div
            className="mono"
            style={{
              fontSize: 26,
              fontWeight: 700,
              color: 'var(--forest-950)',
              letterSpacing: '0.04em',
              margin: '4px 0 8px',
            }}
          >
            {pass.code}
          </div>
          <button type="button" className="btn btn-secondary btn-sm" onClick={handleCopyCode}>
            <Copy size={13} />
            <span>{copied ? 'Copied!' : 'Copy Code'}</span>
          </button>
        </div>

        <PickupQrCodeSvg code={pass.code} />
      </div>

      <div
        style={{
          fontSize: 13,
          color: 'var(--ink-700)',
          display: 'grid',
          gap: 6,
          marginBottom: 22,
        }}
      >
        <div>
          <strong>Reserved:</strong> {pass.portions} portions — {pass.listingTitle}
        </div>
        <div>
          <strong>Location:</strong> {pass.address} ({pass.area})
        </div>
        <div>
          <strong>Window:</strong> {pass.pickupWindowLabel}
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10 }}>
        <button type="button" className="btn btn-secondary" onClick={onClose}>
          Back to Listings
        </button>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => {
            onClose();
            onGoToPickups();
          }}
        >
          Open My Pickups
        </button>
      </div>
    </div>
  );
}
