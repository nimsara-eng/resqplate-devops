// Label + input wrapper so every form looks the same
import React from 'react';

export default function FormField({ label, children }) {
  return (
    <div>
      <label className="form-label">{label}</label>
      {children}
    </div>
  );
}
