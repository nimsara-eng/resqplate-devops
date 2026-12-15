// "Sign In | Create Account" pill switch
import React from 'react';

const MODES = [
  { id: 'login', label: 'Sign In' },
  { id: 'signup', label: 'Create Account' },
];

export default function AuthModeToggle({ mode, onChange }) {
  return (
    <div
      style={{
        display: 'inline-flex',
        background: 'var(--bg-subtle)',
        padding: 3,
        borderRadius: 999,
        marginBottom: 10,
      }}
    >
      {MODES.map((m) => (
        <button
          key={m.id}
          type="button"
          onClick={() => onChange(m.id)}
          style={{
            padding: '5px 14px',
            borderRadius: 999,
            fontSize: 12.5,
            fontWeight: 700,
            background: mode === m.id ? '#FFFFFF' : 'transparent',
            color: 'var(--ink-900)',
            boxShadow: mode === m.id ? 'var(--shadow-xs)' : 'none',
          }}
        >
          {m.label}
        </button>
      ))}
    </div>
  );
}
