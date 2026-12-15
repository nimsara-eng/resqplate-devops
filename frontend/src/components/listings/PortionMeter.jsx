// "12 of 25 portions left" with a coloured progress bar
import React from 'react';
import ProgressBar from '../common/ProgressBar';

export default function PortionMeter({
  portionsLeft,
  totalPortions,
  isSoldOut,
  isLowStock,
  isUrgent,
}) {
  const percent = Math.min(100, Math.max(0, Math.round((portionsLeft / totalPortions) * 100)));
  const color = isSoldOut ? '#94A3B8' : isLowStock || isUrgent ? '#D97706' : '#16A34A';
  const status = isSoldOut ? 'Fully Reserved' : isLowStock ? 'Almost gone!' : 'Ready now';

  return (
    <div className="portion-meter-box">
      <div className="portion-meter-header">
        <span style={{ fontWeight: 700, color: 'var(--ink-900)' }} className="tabular">
          {portionsLeft} of {totalPortions} portions left
        </span>
        <span
          style={{
            fontSize: 12,
            fontWeight: 600,
            color: isLowStock ? 'var(--amber-700)' : 'var(--emerald-600)',
          }}
        >
          {status}
        </span>
      </div>
      <ProgressBar
        percent={percent}
        color={color}
        shimmer={!isSoldOut && !isLowStock && !isUrgent}
      />
    </div>
  );
}
