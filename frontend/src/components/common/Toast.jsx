// Bottom-right feedback message. tone: 'success' | 'error'
import React from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';

export default function Toast({ toast }) {
  if (!toast) return null;
  const isError = toast.tone === 'error';

  return (
    <div
      className="toast-banner"
      role={isError ? 'alert' : 'status'}
      style={isError ? { background: '#7F1D1D' } : undefined}
    >
      {isError ? (
        <AlertCircle size={17} color="#FCA5A5" />
      ) : (
        <CheckCircle2 size={17} color="#34D399" />
      )}
      <span>{toast.msg}</span>
    </div>
  );
}
