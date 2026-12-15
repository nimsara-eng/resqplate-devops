// Dark site footer
import React from 'react';
import { BrandMark } from '../illustrations/Illustrations';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div
        className="container"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 20,
        }}
      >
        <div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              color: '#FFFFFF',
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
              fontSize: 18,
              marginBottom: 6,
            }}
          >
            <BrandMark size={28} />
            <span>ResQPlate · Sri Lanka</span>
          </div>
          <p style={{ fontSize: 13, color: '#94A3B8', maxWidth: 460 }}>
            Bridging Colombo’s hospitality kitchens and community charities to eliminate avoidable
            food waste.
          </p>
        </div>

        <div style={{ fontSize: 12.5, color: '#94A3B8', textAlign: 'right' }}>
          <div className="mono" style={{ color: '#34D399', marginBottom: 4 }}>
            resqplate.koreacentral.cloudapp.azure.com
          </div>
          <div>React 19 · Express 5 · MongoDB 8 · Docker &amp; Nginx</div>
        </div>
      </div>
    </footer>
  );
}
