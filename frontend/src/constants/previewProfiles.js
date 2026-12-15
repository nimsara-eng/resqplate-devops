// Fake users for "Preview as" buttons and offline demo mode (no backend account, view only)
export const PREVIEW_PROFILES = {
  receiver: {
    name: 'Voice of Colombo NGO',
    email: 'pickup@voiceofcolombo.org',
    role: 'receiver',
    receiverType: 'ngo',
    zone: 'Colombo 03',
  },
  donor: {
    name: 'Cinnamon Grand Kitchen',
    email: 'sustainability@cinnamongrand.lk',
    role: 'donor',
    zone: 'Colombo 03',
  },
  admin: {
    name: 'ResQPlate Ops Admin',
    email: 'admin@resqplate.lk',
    role: 'admin',
    zone: 'Colombo 01',
  },
};

export const ROLE_HOME_TAB = { donor: 'donor', admin: 'admin', receiver: 'explore' };
