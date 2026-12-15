// Sticky top header: logo, main tabs, account buttons, "Post Food"
import React from 'react';
import { LogIn, LogOut, PlusCircle, UserCheck } from 'lucide-react';
import { BrandMark } from '../illustrations/Illustrations';
import { NAV_TABS } from '../../constants/navigation';

export default function Navbar({
  activeTab,
  onNavigate,
  counts,
  currentUser,
  onOpenAuth,
  onLogout,
  onQuickPost,
}) {
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <button
          type="button"
          className="brand-logo"
          onClick={() => onNavigate('explore')}
          aria-label="ResQPlate Home"
        >
          <BrandMark size={34} />
          <span>ResQPlate</span>
          <span className="brand-badge">COLOMBO</span>
        </button>

        <nav className="nav-links" aria-label="Primary Navigation">
          {NAV_TABS.map(({ id, label, icon, count }) => {
            const Icon = icon;
            const value = count ? counts[count] : 0;
            // "Browse" always shows its count, "My Pickups" only when there are some
            const showCount = count === 'listings' || value > 0;
            return (
              <button
                key={id}
                type="button"
                className={`nav-tab ${activeTab === id ? 'active' : ''}`}
                onClick={() => onNavigate(id)}
              >
                <Icon size={15} />
                <span>{label}</span>
                {count && showCount && <span className="nav-count tabular">{value}</span>}
              </button>
            );
          })}
        </nav>

        <div className="nav-actions">
          <button type="button" className="btn btn-secondary btn-sm" onClick={onOpenAuth}>
            {currentUser ? (
              <>
                <UserCheck size={15} color="#16A34A" />
                <span>{currentUser.name}</span>
              </>
            ) : (
              <>
                <LogIn size={15} />
                <span>Log in / Join</span>
              </>
            )}
          </button>

          {currentUser && (
            <button type="button" className="btn btn-ghost btn-sm" onClick={onLogout}>
              <LogOut size={15} />
              <span>Sign out</span>
            </button>
          )}

          <button type="button" className="btn btn-primary btn-sm" onClick={onQuickPost}>
            <PlusCircle size={15} />
            <span>Post Food</span>
          </button>
        </div>
      </div>
    </header>
  );
}
