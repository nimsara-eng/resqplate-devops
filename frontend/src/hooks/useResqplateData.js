// App data + actions: listings, reservations, signed-in user, and what happens on each button.
// UI side effects (toasts, opening the login modal, switching tabs) come in as callbacks.
import { useEffect, useMemo, useState } from 'react';
import { resqplateApi, saveReservations } from '../services/resqplateApi';
import { PREVIEW_PROFILES, ROLE_HOME_TAB } from '../constants/previewProfiles';

export default function useResqplateData({ showToast, openAuth, goToTab }) {
  const [listings, setListings] = useState([]);
  const [reservations, setReservations] = useState([]);
  const [dataSource, setDataSource] = useState('demo'); // 'api' | 'demo'
  const [currentUser, setCurrentUser] = useState(null);

  // First load: listings, saved pickup passes and the signed-in user
  useEffect(() => {
    let mounted = true;
    (async () => {
      let listingsRes;
      try {
        listingsRes = await resqplateApi.getListings();
      } catch (err) {
        listingsRes = { data: [], source: 'api' };
        if (mounted) showToast(err.message, 'error');
      }
      const [savedReservations, user] = await Promise.all([
        resqplateApi.getReservations(listingsRes.source),
        listingsRes.source === 'api' ? resqplateApi.restoreSession() : null,
      ]);
      if (!mounted) return;
      setListings(listingsRes.data);
      setDataSource(listingsRes.source);
      setReservations(savedReservations);
      // Backend offline: show the demo as an NGO receiver
      setCurrentUser(user || (listingsRes.source === 'demo' ? PREVIEW_PROFILES.receiver : null));
    })();
    return () => {
      mounted = false;
    };
  }, [showToast]);

  // Backend has no "my reservations" endpoint yet, so keep pickup passes in this browser
  useEffect(() => {
    if (dataSource === 'api') saveReservations(reservations);
  }, [reservations, dataSource]);

  const stats = useMemo(
    () => ({
      totalAvailablePortions: listings.reduce((sum, i) => sum + Math.max(0, i.portionsLeft), 0),
      activeListingsCount: listings.filter((i) => i.portionsLeft > 0).length,
      activeReservationsCount: reservations.filter((r) => r.status === 'reserved').length,
    }),
    [listings, reservations],
  );

  // Shows the backend error; asks the user to sign in when the role is wrong / not logged in
  const handleActionError = (err, neededAccount) => {
    const needsLogin = err.status === 401 || err.status === 403;
    const hint = needsLogin ? ` Sign in with a ${neededAccount} account.` : '';
    showToast(`${err.message}.${hint}`.replace('..', '.'), 'error');
    if (err.status === 401) setCurrentUser(null);
    if (needsLogin) openAuth();
  };

  const reserveListing = async (listingId, payload) => {
    let created;
    try {
      created = await resqplateApi.reserveListing(listingId, payload, dataSource);
    } catch (err) {
      handleActionError(err, 'Food Receiver');
      return null;
    }
    setListings((prev) =>
      prev.map((item) =>
        item._id === listingId
          ? { ...item, portionsLeft: Math.max(0, item.portionsLeft - payload.portions) }
          : item,
      ),
    );
    setReservations((prev) => [created, ...prev]);
    showToast(`Reserved ${payload.portions} portions · Pickup code ${created.code}`);
    return created;
  };

  const createListing = async (payload) => {
    let created;
    try {
      created = await resqplateApi.createListing(payload, dataSource);
    } catch (err) {
      handleActionError(err, 'Food Donor');
      return false;
    }
    setListings((prev) => [created, ...prev]);
    showToast(`Published "${created.title}" (${created.totalPortions} portions)`);
    goToTab('explore');
    return true;
  };

  const setReservationCollected = (reservationId) =>
    setReservations((prev) =>
      prev.map((r) => (r._id === reservationId ? { ...r, status: 'collected' } : r)),
    );

  const markCollected = (reservationId) => {
    setReservationCollected(reservationId);
    showToast('Pickup confirmed! Thank you for rescuing surplus food.');
  };

  const closeListing = (listingId) => {
    setListings((prev) =>
      prev.map((item) => (item._id === listingId ? { ...item, portionsLeft: 0 } : item)),
    );
    showToast('Listing pickup window closed.');
  };

  // Donor counter check of a receiver's pickup code (UI-only for now)
  const verifyPickupCode = (code) => {
    const match = reservations.find((r) => r.code.toUpperCase() === code);
    if (!match) return { ok: false, message: `No reservation found matching ${code}.` };
    if (match.status === 'collected') {
      return { ok: false, message: `Code ${code} was already collected.` };
    }
    setReservationCollected(match._id);
    showToast(`Verified ${code} · Handover of ${match.portions} portions complete!`);
    return {
      ok: true,
      message: `Verified! Hand over ${match.portions} portions to ${match.receiverName}.`,
    };
  };

  // Real login/signup (throws so the form can show the error). No password = preview profile.
  const signIn = async (mode, creds) => {
    let user;
    if (!creds.password) {
      resqplateApi.logout();
      user = { ...creds, preview: true };
    } else {
      user = await resqplateApi.authenticate(mode, creds);
    }
    setCurrentUser(user);
    goToTab(ROLE_HOME_TAB[user.role] || 'explore');
    showToast(
      user.preview
        ? `Preview as ${user.name} (${user.role}). Sign in with a real account to post or reserve.`
        : `Signed in as ${user.name} (${user.role})`,
    );
  };

  const signOut = () => {
    resqplateApi.logout();
    setCurrentUser(null);
    goToTab('explore');
    showToast('Signed out');
  };

  // "Preview as" ribbon buttons: switch the view only, real actions still need an account
  const previewAs = (role) => {
    if (dataSource === 'api') resqplateApi.logout();
    setCurrentUser({ ...PREVIEW_PROFILES[role], preview: true });
    goToTab(ROLE_HOME_TAB[role]);
    showToast(`Switched preview to ${role.toUpperCase()} view`);
  };

  return {
    listings,
    reservations,
    dataSource,
    currentUser,
    stats,
    actions: {
      reserveListing,
      createListing,
      markCollected,
      closeListing,
      verifyPickupCode,
      signIn,
      signOut,
      previewAs,
    },
  };
}
