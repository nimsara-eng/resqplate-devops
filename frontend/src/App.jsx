// Root component: picks the active page and opens the popups.
// Data + actions live in hooks/useResqplateData.js, backend calls in services/.
import React, { useCallback, useState } from 'react';
import StatusRibbon from './components/layout/StatusRibbon';
import Navbar from './components/layout/Navbar';
import MobileBottomNav from './components/layout/MobileBottomNav';
import Footer from './components/layout/Footer';
import Toast from './components/common/Toast';
import AuthModal from './components/auth/AuthModal';
import FoodDetailModal from './components/listings/FoodDetailModal';
import ReserveModal from './components/reservations/ReserveModal';
import ExplorePage from './pages/ExplorePage';
import MyPickupsPage from './pages/MyPickupsPage';
import DonorDashboardPage from './pages/DonorDashboardPage';
import AdminConsolePage from './pages/AdminConsolePage';
import useToast from './hooks/useToast';
import useNow from './hooks/useNow';
import useResqplateData from './hooks/useResqplateData';
import { canOpenTab, tabsFor } from './constants/navigation';

export default function App() {
  const [requestedTab, setActiveTab] = useState('explore'); // explore | pickups | donor | admin
  const [inspectedListing, setInspectedListing] = useState(null);
  const [reserveListing, setReserveListing] = useState(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);

  const { toast, showToast } = useToast();
  const nowMs = useNow();
  const openAuth = useCallback(() => setAuthModalOpen(true), []);

  const { listings, reservations, dataSource, currentUser, stats, actions } = useResqplateData({
    showToast,
    openAuth,
    goToTab: setActiveTab,
  });

  // Guests see only public pages; donor/admin/pickups pages need the matching account.
  // (The backend also rejects admin/donor API calls from other accounts.)
  const tabs = tabsFor(currentUser);
  const activeTab = canOpenTab(requestedTab, currentUser) ? requestedTab : 'explore';

  // "Post Food": donors go to their dashboard, everyone else is asked to sign in as a donor
  const goPostFood = () => {
    if (canOpenTab('donor', currentUser)) {
      setActiveTab('donor');
    } else {
      showToast('Sign in with a Food Donor account to post food.', 'error');
      openAuth();
    }
  };

  const navCounts = {
    listings: stats.activeListingsCount,
    reservations: stats.activeReservationsCount,
  };

  return (
    <div>
      <StatusRibbon dataSource={dataSource} />
      <Navbar
        tabs={tabs}
        activeTab={activeTab}
        onNavigate={setActiveTab}
        counts={navCounts}
        currentUser={currentUser}
        onOpenAuth={openAuth}
        onLogout={actions.signOut}
        onQuickPost={goPostFood}
      />
      <MobileBottomNav
        tabs={tabs}
        activeTab={activeTab}
        onNavigate={setActiveTab}
        counts={navCounts}
      />

      {activeTab === 'explore' && (
        <ExplorePage
          listings={listings}
          totalAvailablePortions={stats.totalAvailablePortions}
          nowMs={nowMs}
          onInspectFood={setInspectedListing}
          onReserve={setReserveListing}
          onPostSurplus={goPostFood}
        />
      )}

      {activeTab === 'pickups' && (
        <MyPickupsPage
          reservations={reservations}
          onMarkCollected={actions.markCollected}
          onBackToExplore={() => setActiveTab('explore')}
        />
      )}

      {activeTab === 'donor' && (
        <DonorDashboardPage
          listings={listings}
          reservations={reservations}
          currentUser={currentUser}
          onCreateListing={actions.createListing}
          onCloseListing={actions.closeListing}
          onVerifyPickupCode={actions.verifyPickupCode}
        />
      )}

      {activeTab === 'admin' && (
        <AdminConsolePage listings={listings} reservations={reservations} />
      )}

      {inspectedListing && (
        <FoodDetailModal
          listing={inspectedListing}
          onClose={() => setInspectedListing(null)}
          onProceedToReserve={setReserveListing}
        />
      )}

      {reserveListing && (
        <ReserveModal
          listing={reserveListing}
          currentUser={currentUser}
          onClose={() => setReserveListing(null)}
          onConfirmReservation={actions.reserveListing}
          onGoToPickups={() => setActiveTab('pickups')}
        />
      )}

      {authModalOpen && (
        <AuthModal onClose={() => setAuthModalOpen(false)} onAuthenticated={actions.signIn} />
      )}

      <Toast toast={toast} />
      <Footer />
    </div>
  );
}
