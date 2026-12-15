// Main app tabs, shared by the desktop Navbar and the mobile bottom bar.
// `roles` = which signed-in account types may open the tab (no `roles` = public, guests too).
// This only hides the UI; the backend checks the role again on every protected API call.
import { Compass, ShieldCheck, Store, TicketCheck } from 'lucide-react';

export const NAV_TABS = [
  {
    id: 'explore',
    label: 'Browse Surplus',
    mobileLabel: 'Explore',
    icon: Compass,
    count: 'listings',
  },
  {
    id: 'pickups',
    label: 'My Pickups',
    mobileLabel: 'Pickups',
    icon: TicketCheck,
    count: 'reservations',
    roles: ['receiver'],
  },
  {
    id: 'donor',
    label: 'Donor Dashboard',
    mobileLabel: 'Donor',
    icon: Store,
    roles: ['donor'],
  },
  {
    id: 'admin',
    label: 'Admin',
    mobileLabel: 'Admin',
    icon: ShieldCheck,
    roles: ['admin'],
  },
];

// Page each account type lands on after signing in
export const ROLE_HOME_TAB = {
  donor: 'donor',
  admin: 'admin',
  receiver: 'explore',
};

export function canOpenTab(tabId, user) {
  const tab = NAV_TABS.find((t) => t.id === tabId);
  if (!tab) return false;
  if (!tab.roles) return true;
  return Boolean(user?.authenticated && tab.roles.includes(user.role));
}

export const tabsFor = (user) => NAV_TABS.filter((t) => canOpenTab(t.id, user));
