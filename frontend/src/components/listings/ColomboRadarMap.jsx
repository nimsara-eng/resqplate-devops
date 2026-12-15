// Schematic Colombo map with live kitchen pins (click a zone to filter)
import React from 'react';
import { Navigation, Sparkles } from 'lucide-react';
import { COLOMBO_ZONES } from '../../data/colomboData';

export default function ColomboRadarMap({
  listings,
  selectedArea,
  onSelectArea,
  onReserveListing,
}) {
  const activeListings = listings.filter((item) => item.portionsLeft > 0);

  return (
    <aside className="radar-panel reveal-up" aria-label="Colombo Live Surplus Radar">
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 12,
        }}
      >
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
            <Navigation size={15} color="#16A34A" />
            <h3 style={{ fontSize: 15, fontWeight: 700 }}>Colombo Rescue Radar</h3>
          </div>
          <p style={{ fontSize: 12, color: 'var(--ink-500)', marginTop: 2 }}>
            Click a pulsing kitchen pin to inspect or filter by zone
          </p>
        </div>
        {selectedArea !== 'all' && (
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => onSelectArea('all')}
          >
            Reset Zone
          </button>
        )}
      </div>

      {/* Schematic Greater Colombo Coastline & Zone Radar */}
      <div
        style={{
          borderRadius: 14,
          overflow: 'hidden',
          border: '1px solid var(--border-subtle)',
          background: '#EAF3EE',
        }}
      >
        <svg
          viewBox="0 0 100 100"
          style={{ width: '100%', height: 'auto', display: 'block' }}
          role="img"
          aria-label="Schematic map of Colombo food rescue zones"
        >
          <path d="M0 0 H26 L31 45 L35 78 L39 100 H0 Z" fill="#D7ECEB" />
          <path
            d="M26 0 L31 45 L35 78 L39 100"
            fill="none"
            stroke="#94C5C3"
            strokeWidth="0.9"
            strokeDasharray="2 1.5"
          />
          <text
            x="6"
            y="56"
            fill="#4B8382"
            fontSize="3.2"
            fontWeight="600"
            transform="rotate(-84 11 56)"
          >
            INDIAN OCEAN · GALLE FACE TO MT. LAVINIA
          </text>

          <path
            d="M30 18 L34 42 L39 69 L43 88 M38 30 L54 41 L78 44 M54 41 L56 56 L68 68"
            stroke="#CFE0D5"
            strokeWidth="1"
            fill="none"
          />

          <ellipse cx="36" cy="27" rx="3.2" ry="2" fill="#CBE4E3" />
          <ellipse cx="81" cy="46" rx="4.5" ry="2.8" fill="#CBE4E3" />

          {COLOMBO_ZONES.filter((z) => z.x).map((zone) => {
            const isSelected = selectedArea === zone.id;
            return (
              <g
                key={zone.id}
                onClick={() => onSelectArea(isSelected ? 'all' : zone.id)}
                style={{ cursor: 'pointer' }}
              >
                <circle
                  cx={zone.x}
                  cy={zone.y}
                  r={isSelected ? 3.2 : 1.6}
                  fill={isSelected ? '#0B3B24' : '#94B2A0'}
                  opacity={isSelected ? 0.22 : 0.55}
                />
                <text
                  x={zone.x + 2.4}
                  y={zone.y + 1}
                  fontSize="2.85"
                  fontWeight={isSelected ? '700' : '600'}
                  fill={isSelected ? '#0B3B24' : '#4E6759'}
                >
                  {zone.short}
                </text>
              </g>
            );
          })}

          {activeListings.map((item, idx) => {
            const px = item.coordinates?.x ?? 45 + (idx % 3) * 8;
            const py = item.coordinates?.y ?? 40 + (idx % 4) * 9;
            const urgent = item.portionsLeft <= 6;
            return (
              <g
                key={item._id}
                onClick={() => onReserveListing(item)}
                style={{ cursor: 'pointer' }}
              >
                <circle
                  className="radar-pulse-ring"
                  cx={px}
                  cy={py}
                  r="3"
                  fill={urgent ? '#F59E0B' : '#16A34A'}
                />
                <circle
                  cx={px}
                  cy={py}
                  r="2.5"
                  fill={urgent ? '#D97706' : '#0B3B24'}
                  stroke="#FFFFFF"
                  strokeWidth="0.8"
                />
                <title>
                  {`${item.donorName} (${item.area}) – ${item.title} (${item.portionsLeft} portions left)`}
                </title>
              </g>
            );
          })}
        </svg>
      </div>

      <div
        style={{
          marginTop: 14,
          display: 'flex',
          flexDirection: 'column',
          gap: 8,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            fontSize: 12,
            color: 'var(--ink-500)',
            fontWeight: 600,
          }}
        >
          <span>Nearest Active Menus</span>
          <span className="tabular">{activeListings.length} kitchens open</span>
        </div>

        {activeListings.slice(0, 3).map((item) => (
          <button
            key={item._id}
            type="button"
            onClick={() => onReserveListing(item)}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 10,
              textAlign: 'left',
              padding: '9px 11px',
              borderRadius: 10,
              background: 'var(--bg-canvas)',
              border: '1px solid var(--border-subtle)',
              transition: 'border-color 0.16s ease, transform 0.16s ease',
            }}
          >
            <div style={{ minWidth: 0 }}>
              <div
                style={{
                  fontSize: 12.5,
                  fontWeight: 700,
                  color: 'var(--ink-900)',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {item.title}
              </div>
              <div style={{ fontSize: 11.5, color: 'var(--ink-500)' }}>
                {item.donorName} · {item.distanceKm} km
              </div>
            </div>
            <span className="pill pill-emerald tabular" style={{ flexShrink: 0 }}>
              <Sparkles size={11} />
              {item.portionsLeft} left
            </span>
          </button>
        ))}
      </div>
    </aside>
  );
}
