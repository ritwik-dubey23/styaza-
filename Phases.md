# Implementation Roadmap & Phases - Stayza

## Phase 1: Foundation & Documentation (Completed)
- [x] Create core documentation files (`PRD.md`, `Architecture.md`, `Rules.md`, `Phases.md`, `Design.md`, `Memory.md`, `README.md`).
- [x] Configure root `.gitignore` to prevent secret leaks.

## Phase 2: Backend REST API Setup
- [ ] Initialize `backend/package.json` and install Express, Mongoose, dotenv, cors, jsonwebtoken, bcryptjs, multer, cloudinary.
- [ ] Create `backend/.env` with credentials from `ref/.env`.
- [ ] Build database connection `config/db.js` and Cloudinary integration `config/cloudinary.js`.
- [ ] Define Mongoose models (`User`, `Listing`, `Visit`, `Review`).
- [ ] Implement JWT Auth Controller (`authController.js`) & JWT Middleware (`authMiddleware.js`).
- [ ] Implement Listing Controller & Routes (`listingController.js`, `listingRoutes.js`).
- [ ] Implement Visit Schedule Controller & Routes (`visitController.js`, `visitRoutes.js`).
- [ ] Implement User Favorites Controller & Routes (`userController.js`, `userRoutes.js`).
- [ ] Create database seed script `utils/seedData.js` with realistic Koramangala, HSR Layout & Indiranagar PG stays.

## Phase 3: Frontend Stitch Design System & Setup
- [ ] Initialize `frontend/package.json` with React + Vite + Tailwind CSS.
- [ ] Configure `src/index.css` with Google Stitch color tokens (`#0F172A` Slate Navy, `#F8FAFC` Surface, `#0D9488` Emerald, `#F59E0B` Amber) and fonts (*Plus Jakarta Sans*, *Inter*).
- [ ] Create `services/api.js` with Axios instance and JWT request interceptor.
- [ ] Create `AuthContext.jsx` and `ThemeContext.jsx` (Light & Dark Mode support).
- [ ] Build global `Navbar.jsx`, `MobileNav.jsx`, `PropertyCard.jsx`, `ScheduleVisitModal.jsx`, and `FilterModal.jsx`.

## Phase 4: Page Assembly & Feature Integration
- [ ] Build **HomePage.jsx** (Hero with interior overlay, space-type chips, trending hotspots, listing feed, transit map preview).
- [ ] Build **PropertyDetailsPage.jsx** (Image carousel, trust badges, transparent pricing, food menu breakdown, amenities list, schedule visit trigger, direct owner call/chat drawer).
- [ ] Build **OwnerDashboard.jsx** (Listings manager, Add new property modal, Visit schedule approvals).
- [ ] Build **LoginPage.jsx** & **SignupPage.jsx** (Tenant vs Owner tab toggle).
- [ ] Build **SavedPropertiesPage.jsx** & **MyVisitsPage.jsx**.

## Phase 5: Verification, Testing & Polish
- [ ] Seed database with initial listing records.
- [ ] Verify backend running on `http://localhost:5000`.
- [ ] Verify frontend running on `http://localhost:5173`.
- [ ] Test full auth flow (Login/Register), listing filters, visit schedule creation, and owner approval.
- [ ] Update `Memory.md` with completed progress.
