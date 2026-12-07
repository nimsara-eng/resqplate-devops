/**
 * ResQPlate - Surplus Food Rescue & Community Distribution Platform
 * App shell: header, page routes, footer and the shared login / post-food dialogs.
 */

import { useCallback, useEffect, useState } from "react";
import { Route, Routes, useLocation, useNavigate } from "react-router-dom";

import Header from "./components/layout/Header.jsx";
import Footer from "./components/layout/Footer.jsx";
import AuthModal from "./components/auth/AuthModal.jsx";
import CreateListingModal from "./components/listings/CreateListingModal.jsx";
import Home from "./pages/Home/Home.jsx";
import FoodListings from "./pages/FoodListings/FoodListings.jsx";
import NotFound from "./pages/NotFound/NotFound.jsx";
import { useAuth } from "./context/AuthContext.jsx";
import "./App.css";

// Scroll to "#section" links (e.g. /#how-it-works) and to the top on page change
function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return null;
}

export default function App() {
  const { login, signup } = useAuth();
  const navigate = useNavigate();

  const [authModal, setAuthModal] = useState({ open: false, notice: "" });
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [listingsRefreshKey, setListingsRefreshKey] = useState(0);

  const openAuth = useCallback((notice = "") => {
    setAuthModal({ open: true, notice: typeof notice === "string" ? notice : "" });
  }, []);
  const closeAuth = useCallback(() => setAuthModal({ open: false, notice: "" }), []);

  const openCreateListing = useCallback(() => setIsCreateModalOpen(true), []);
  const closeCreateListing = useCallback(() => setIsCreateModalOpen(false), []);

  const handleLogin = async (credentials) => {
    await login(credentials);
    closeAuth();
  };

  const handleSignup = async (details) => {
    await signup(details);
    closeAuth();
  };

  const handleListingCreated = () => {
    setIsCreateModalOpen(false);
    setListingsRefreshKey((key) => key + 1);
    navigate("/food");
  };

  const requireLoginForListing = () => {
    setIsCreateModalOpen(false);
    openAuth("Log in with a food provider account to post surplus food.");
  };

  return (
    <div className="resq-app">
      <ScrollManager />

      <Header onOpenAuth={() => openAuth()} onOfferFood={openCreateListing} />

      <main>
        <Routes>
          <Route
            path="/"
            element={<Home onOfferFood={openCreateListing} onOpenAuth={() => openAuth()} />}
          />
          <Route
            path="/food"
            element={<FoodListings refreshKey={listingsRefreshKey} onRequireLogin={openAuth} />}
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer onOfferFood={openCreateListing} onOpenAuth={() => openAuth()} />

      <CreateListingModal
        isOpen={isCreateModalOpen}
        onClose={closeCreateListing}
        onCreated={handleListingCreated}
        onRequireLogin={requireLoginForListing}
      />

      <AuthModal
        isOpen={authModal.open}
        notice={authModal.notice}
        onClose={closeAuth}
        onLogin={handleLogin}
        onSignup={handleSignup}
      />
    </div>
  );
}
