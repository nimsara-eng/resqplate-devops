# ResQPlate Frontend (React 19 + Vite)

Clean, startup-grade surplus food rescue and distribution frontend designed for **Greater Colombo, Sri Lanka**.

## Tech & Design Highlights
- **Stack**: React 19 + Vite 6 + Lucide Icons, zero heavy UI framework bloat, served by Nginx 1.27 in Docker.
- **Typography & Palette**: `Plus Jakarta Sans` headings, `Inter` tabular UI metrics, `JetBrains Mono` verification codes & zone tags, paired with a botanical forest (`#0B3B24`) and rescue emerald (`#16A34A`) palette.
- **Zero Stock Photos**: Custom vector food-category illustrations, dispatch route artwork, deterministic SVG QR pickup passes (`RQP-XXXX`), and an interactive **Greater Colombo Rescue Radar Map**.
- **All 3 User Roles**:
  - **Receivers (NGOs & Individuals)**: Browse & filter by Colombo postal zone, distance (`2–10 km`), category, and closing-soon urgency; reserve portions and collect with a QR pass.
  - **Food Donors (Hotels, Restaurants, Bakeries, Supermarkets)**: Post surplus food in seconds, manage active portions, and verify `RQP-XXXX` handover codes at the counter.
  - **Platform Admins**: Verify Sri Lankan NGO / BRN partner registrations, inspect Colombo zone supply-vs-demand balance, and monitor cluster health.

## Local Development

```bash
cd D:\ResQPlate\frontend
npm run dev
```

## Lint & Production Build (Jenkins CI Ready)

```bash
npm run lint
npm run build
```

## Folder Structure (where to find things)

```
src/
├── main.jsx                 # React entry point
├── App.jsx                  # Picks the active page, opens popups (no business logic)
├── pages/                   # One file per tab
│   ├── ExplorePage.jsx      #   Browse Surplus (home)
│   ├── MyPickupsPage.jsx    #   My Pickups
│   ├── DonorDashboardPage.jsx
│   └── AdminConsolePage.jsx
├── components/
│   ├── common/              # Reusable building blocks: Modal, Toast, PageHeader, KpiCard,
│   │                        #   ChoiceCard, ChipGroup, FormField, EmptyState, ProgressBar,
│   │                        #   IconText, InfoTile, Alert
│   ├── layout/              # StatusRibbon, Navbar, MobileBottomNav, Footer
│   ├── home/                # HeroSection, HeroFoodCarousel, FoodShowcaseSection, HowItWorksStrip
│   ├── listings/            # LiveMarketplace, ListingFilters, ListingGrid, ListingCard,
│   │                        #   MenuPreview, PortionMeter, FoodDetailModal, ColomboRadarMap,
│   │                        #   AnimatedFoodMedia
│   ├── reservations/        # ReserveModal (ReserveForm -> PickupPassConfirmation),
│   │                        #   PortionStepper, PickupPassCard, CompletedPickupRow
│   ├── auth/                # AuthModal, AuthModeToggle, PreviewRoleButtons
│   ├── donor/               # DonorStats, PostListingForm, PickupVerificationCard, InventoryList
│   ├── admin/               # VerificationQueue, ZoneSupplyChart, StackStatusCard
│   └── illustrations/       # SVG logo, QR code and food art
├── hooks/
│   ├── useResqplateData.js  # Listings, reservations, user + all actions (reserve, post, login...)
│   ├── useListingFilters.js # Marketplace search / filter / sort
│   ├── useToast.js          # Toast messages
│   └── useNow.js            # Clock for "12m left" countdowns
├── services/
│   ├── apiClient.js         # fetch wrapper, JWT token, ApiError
│   ├── resqplateApi.js      # Every backend call (auth, donations)
│   └── mappers.js           # Backend Donation/User <-> UI listing/user
├── constants/               # Nav tabs, preview profiles
├── data/colomboData.js      # Zones, categories, demo data
├── utils/                   # time + menu item helpers
└── styles/index.css         # All styles
```

Quick guide: a button does nothing? Look at `hooks/useResqplateData.js`. Wrong data from the server? `services/`. Change how something looks? Find it under `components/<feature>/`.

## Express 5 Backend Integration
`src/services/resqplateApi.js` talks to the real backend through `VITE_API_URL` (default `/api`, proxied to `http://backend:5000/api/` by `nginx.conf` and to `http://localhost:5000` by `vite.config.js`):
- `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me` (JWT saved in localStorage)
- `GET /api/donations` (live listings)
- `POST /api/donations` (Food Donor = backend `provider` role only)
- `POST /api/donations/:id/reserve` (Food Receiver only, reserves the whole donation, returns a `RESQ-XXXXXX` pickup code)

Backend donations are mapped to the UI listing shape in `src/services/mappers.js`. Pickup passes are kept in the browser because the backend has no "my reservations" endpoint yet. Closing a listing and verifying a pickup code are UI-only for now.

If the backend cannot be reached, the app shows the Colombo demo data instead (ribbon shows `DEMO MODE · API OFFLINE`). The "Preview as" buttons only switch the view; real actions need a signed-in account.
