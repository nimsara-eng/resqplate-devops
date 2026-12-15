// Small statistic card used in dashboard KPI rows
import React from 'react';

export default function KpiCard({
  label,
  icon,
  value,
  valueStyle,
  note,
  noteStyle,
  noteClassName,
}) {
  return (
    <div className="kpi-card">
      <div className="kpi-card-top">
        <span>{label}</span>
        {icon}
      </div>
      <div className="kpi-card-value tabular" style={valueStyle}>
        {value}
      </div>
      {note && (
        <div
          className={noteClassName}
          style={{ fontSize: 12, color: 'var(--ink-500)', marginTop: 4, ...noteStyle }}
        >
          {note}
        </div>
      )}
    </div>
  );
}
