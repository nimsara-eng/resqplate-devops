// Icon followed by text on one line (addresses, times, notes)
import React from 'react';

export default function IconText({ icon, children, gap = 7, style }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap, ...style }}>
      {icon}
      <span>{children}</span>
    </div>
  );
}
