// Horizontal progress track (percent 0-100)
import React from 'react';

export default function ProgressBar({ percent, color = '#16A34A', shimmer = false }) {
  return (
    <div className="progress-track">
      <div
        className={`progress-fill ${shimmer ? 'shimmer' : ''}`}
        style={{ width: `${percent}%`, backgroundColor: color }}
      />
    </div>
  );
}
