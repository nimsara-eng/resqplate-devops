// Bottom tab bar shown on phones (same tabs as the Navbar)
import React from 'react';
import { NAV_TABS } from '../../constants/navigation';

export default function MobileBottomNav({ activeTab, onNavigate, counts }) {
  return (
    <nav className="mobile-bottom-nav" aria-label="Mobile Navigation">
      {NAV_TABS.map(({ id, mobileLabel, icon, count }) => {
        const Icon = icon;
        return (
          <button
            key={id}
            type="button"
            className={`mobile-nav-btn ${activeTab === id ? 'active' : ''}`}
            onClick={() => onNavigate(id)}
          >
            <Icon size={18} />
            <span>
              {mobileLabel}
              {count ? ` (${counts[count]})` : ''}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
