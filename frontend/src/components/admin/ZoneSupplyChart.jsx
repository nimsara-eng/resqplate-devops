// Supply vs demand bars per Colombo zone (sample numbers)
import React from 'react';
import { Activity } from 'lucide-react';
import ProgressBar from '../common/ProgressBar';

const ZONE_DISTRIBUTION = [
  { zone: 'Colombo 01–03 (Fort / Kollupitiya)', supply: 82, demand: 74 },
  { zone: 'Colombo 04–06 (Bambalapitiya / Wellawatte)', supply: 64, demand: 79 },
  { zone: 'Colombo 07 & Rajagiriya', supply: 71, demand: 58 },
  { zone: 'Dehiwala / Mount Lavinia / Nugegoda', supply: 46, demand: 72 },
];

export default function ZoneSupplyChart() {
  return (
    <div className="surface-card">
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <Activity size={17} color="#16A34A" />
        <h3 style={{ fontSize: 17 }}>Colombo Supply vs. Receiver Demand</h3>
      </div>

      <div style={{ display: 'grid', gap: 14 }}>
        {ZONE_DISTRIBUTION.map((row) => (
          <div key={row.zone}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: 12.5,
                fontWeight: 600,
                marginBottom: 5,
              }}
            >
              <span>{row.zone}</span>
              <span className="tabular" style={{ color: 'var(--ink-500)' }}>
                Supply {row.supply}% · Demand {row.demand}%
              </span>
            </div>
            <ProgressBar
              percent={row.supply}
              color={row.demand > row.supply ? '#D97706' : '#16A34A'}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
