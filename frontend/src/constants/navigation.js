// Main app tabs, shared by the desktop Navbar and the mobile bottom bar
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
  },
  { id: 'donor', label: 'Donor Dashboard', mobileLabel: 'Donor', icon: Store },
  { id: 'admin', label: 'Admin', mobileLabel: 'Admin', icon: ShieldCheck },
];
