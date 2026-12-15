// Inline message box. tone: 'error' | 'success'
import React from 'react';

const TONES = {
  error: { background: '#FEF2F2', border: '1px solid #FECACA', color: '#991B1B' },
  success: {
    background: 'var(--emerald-50)',
    border: '1px solid #BBF7D0',
    color: 'var(--emerald-600)',
  },
};

export default function Alert({ tone = 'error', children, style }) {
  if (!children) return null;
  return (
    <div
      role={tone === 'error' ? 'alert' : 'status'}
      style={{ borderRadius: 10, padding: '9px 12px', fontSize: 13, ...TONES[tone], ...style }}
    >
      {children}
    </div>
  );
}
