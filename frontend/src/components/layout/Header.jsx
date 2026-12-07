import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const NAV_LINKS = [
  { to: "/food", label: "Find Food" },
  { to: "/#how-it-works", label: "How It Works" },
  { to: "/#safety-standards", label: "Safety Standards" },
  { to: "/#community-impact", label: "Impact" },
  { to: "/#provider-hub", label: "For Food Providers" }
];

export default function Header({ onOpenAuth, onOfferFood }) {
  const { user, logout, checkingSession } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const closeMenu = () => setIsMobileMenuOpen(false);

  // While a saved login is being checked, don't flash the "Log In" button
  const authButton = checkingSession ? null : user ? (
    <button type="button" className="resq-btn-ghost" onClick={logout}>
      Log Out ({user.name})
    </button>
  ) : (
    <button type="button" className="resq-btn-ghost" onClick={onOpenAuth}>
      Log In
    </button>
  );

  return (
    <header className="resq-header">
      <div className="resq-container resq-header-inner">
        <Link to="/" className="resq-brand" aria-label="ResQPlate Home" onClick={closeMenu}>
          <span className="resq-brand-icon" aria-hidden="true">🌱</span>
          <span>ResQPlate</span>
        </Link>

        <nav className="resq-nav" aria-label="Main Navigation">
          {NAV_LINKS.map((link) => (
            <Link key={link.to} to={link.to} className="resq-nav-link">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="resq-header-actions">
          {authButton}
          <button type="button" className="resq-btn-primary" onClick={onOfferFood}>
            Offer Surplus Food
          </button>
          <button
            type="button"
            className="resq-mobile-toggle"
            onClick={() => setIsMobileMenuOpen((open) => !open)}
            aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
          >
            {isMobileMenuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <nav id="mobile-menu" className="resq-mobile-menu" aria-label="Mobile Navigation">
          {NAV_LINKS.map((link) => (
            <Link key={link.to} to={link.to} className="resq-nav-link" onClick={closeMenu}>
              {link.label}
            </Link>
          ))}

          <div className="resq-mobile-actions">
            <button
              type="button"
              className="resq-btn-outline"
              onClick={() => {
                closeMenu();
                if (user) logout();
                else onOpenAuth();
              }}
            >
              {user ? "Log Out" : "Log In"}
            </button>
            <button
              type="button"
              className="resq-btn-primary"
              onClick={() => {
                closeMenu();
                onOfferFood();
              }}
            >
              Offer Food
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
