// All calls the UI makes to the backend live here.
//   POST /api/auth/register  { name, email, password, role: provider|receiver }
//   POST /api/auth/login     { email, password }
//   GET  /api/auth/me        (Bearer token)
//   GET  /api/donations
//   POST /api/donations              (provider only)
//   POST /api/donations/:id/reserve  (receiver only)
//   GET  /api/admin/overview         (admin only)
// source === 'demo' means the backend is offline, so actions are simulated in the browser.
import { INITIAL_LISTINGS, INITIAL_RESERVATIONS } from '../data/colomboData';
import { request, tokenStore } from './apiClient';
import { donationToListing, listingToDonation, toApiRole, toUiUser } from './mappers';

const RESERVATIONS_KEY = 'resqplate_reservations';

/* ---------- Reservations: backend has no list endpoint, keep them in this browser ---------- */
function loadSavedReservations() {
  try {
    const saved = JSON.parse(localStorage.getItem(RESERVATIONS_KEY) || '[]');
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

export function saveReservations(list) {
  localStorage.setItem(RESERVATIONS_KEY, JSON.stringify(list.filter((r) => r.fromApi)));
}

export const resqplateApi = {
  // Real donations from MongoDB. Falls back to demo data only if the backend is unreachable.
  async getListings() {
    try {
      const donations = await request('/donations');
      return { data: donations.map(donationToListing), source: 'api' };
    } catch (err) {
      if (err.status === 0 || err.status >= 500) {
        return { data: INITIAL_LISTINGS, source: 'demo' };
      }
      throw err;
    }
  },

  async getReservations(source) {
    return source === 'api' ? loadSavedReservations() : INITIAL_RESERVATIONS;
  },

  async createListing(payload, source) {
    if (source !== 'api') {
      return {
        _id: `lst-${Date.now()}`,
        verifiedDonor: true,
        distanceKm: 1.5,
        coordinates: { x: 46, y: 48 },
        ...payload,
      };
    }
    const donation = await request('/donations', {
      method: 'POST',
      body: JSON.stringify(listingToDonation(payload)),
    });
    return donationToListing(donation);
  },

  async reserveListing(listingId, payload, source) {
    if (source !== 'api') {
      return {
        _id: `res-${Date.now()}`,
        code: `RQP-${Math.floor(1000 + Math.random() * 9000)}`,
        listingId,
        status: 'reserved',
        createdAt: new Date().toISOString(),
        ...payload,
      };
    }
    const result = await request(`/donations/${listingId}/reserve`, {
      method: 'POST',
    });
    return {
      ...payload,
      _id: result.reservation.id,
      fromApi: true,
      code: result.reservation.code,
      status: result.reservation.status,
      listingId,
      createdAt: new Date().toISOString(),
    };
  },

  // Real login / signup. Returns the UI user and stores the JWT.
  async authenticate(mode, credentials) {
    const body =
      mode === 'signup'
        ? {
            name: credentials.name,
            email: credentials.email,
            password: credentials.password,
            role: toApiRole(credentials.role),
          }
        : { email: credentials.email, password: credentials.password };
    const data = await request(mode === 'signup' ? '/auth/register' : '/auth/login', {
      method: 'POST',
      body: JSON.stringify(body),
    });
    tokenStore.set(data.token);
    return {
      ...toUiUser(data.user),
      receiverType: credentials.receiverType,
      zone: credentials.zone,
    };
  },

  // Restore the signed-in user from a saved JWT (null if none / expired)
  async restoreSession() {
    if (!tokenStore.get()) return null;
    try {
      const data = await request('/auth/me');
      return toUiUser(data.user);
    } catch {
      return null;
    }
  },

  // Admin console numbers. The backend answers 401/403 unless an admin is signed in.
  getAdminOverview() {
    return request('/admin/overview');
  },

  logout() {
    tokenStore.clear();
  },
};
