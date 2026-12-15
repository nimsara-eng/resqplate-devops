// "Portions to Reserve" box with - / + buttons
import React from 'react';
import { Minus, Plus } from 'lucide-react';

export default function PortionStepper({ value, min = 1, max, locked = false, onChange, note }) {
  return (
    <div
      style={{
        background: 'var(--bg-canvas)',
        border: '1px solid var(--border-subtle)',
        borderRadius: 14,
        padding: '14px 16px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 16,
      }}
    >
      <div>
        <div style={{ fontWeight: 700, fontSize: 14.5 }}>Portions to Reserve</div>
        {note && <div style={{ fontSize: 12, color: 'var(--ink-500)' }}>{note}</div>}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <button
          type="button"
          className="btn btn-secondary btn-sm"
          onClick={() => onChange(Math.max(min, value - 1))}
          disabled={locked || value <= min}
          aria-label="Decrease portions"
        >
          <Minus size={15} />
        </button>
        <span
          className="tabular"
          style={{ fontSize: 22, fontWeight: 800, minWidth: 34, textAlign: 'center' }}
        >
          {value}
        </span>
        <button
          type="button"
          className="btn btn-secondary btn-sm"
          onClick={() => onChange(Math.min(max, value + 1))}
          disabled={locked || value >= max}
          aria-label="Increase portions"
        >
          <Plus size={15} />
        </button>
      </div>
    </div>
  );
}
