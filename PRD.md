# Product Requirements Document (PRD) - Stayza

## 1. Executive Summary
**Stayza** is a modern, high-trust PG, hostel, and co-living rental discovery platform engineered specifically for young Indian college students and relocating working professionals. Stayza eliminates rental scams and hidden brokerages by providing direct owner connectivity, physically verified stays, transparent room-sharing pricing, and integrated visit scheduling.

---

## 2. Target Audience
1. **Students**: College students seeking affordable, verified PGs near university campuses with food facilities and Wi-Fi.
2. **Working Professionals**: Young IT and corporate professionals needing hassle-free co-living or 1/2 BHK flatshares near tech parks and metro stations.
3. **Property Owners / PG Managers**: Independent house owners and hostel operators looking for verified tenants without paying heavy broker commissions.

---

## 3. Key Product Features

### A. Tenant Features
- **Hero & Search Hub**: Multi-parameter search by location (college/tech park/metro), space type (Boys PG, Girls PG, Co-Living, 1/2 BHK Flat), and monthly budget.
- **Verified Property Listings**: Detailed cards featuring verified trust tags, direct owner response time, rating, monthly rent, sharing options, and distance to transit hubs.
- **Property Details View**:
  - Image gallery with lightbox view.
  - Transparent sharing pricing breakdown (Single, Double, Triple sharing).
  - Daily food menu breakdown (Breakfast, Lunch, Dinner).
  - Comprehensive amenity chips (Central AC, High-speed Wi-Fi, Daily Housekeeping, Geyser, Laundry).
  - Exact location & transit proximity details.
  - Direct owner contact quick drawer (Call / Chat).
- **Schedule Visit**: Interactive booking modal allowing tenants to pick date & time slot for physical/virtual property inspection.
- **Favorites & Saved Properties**: Save properties with real-time state persistence.
- **My Visits Dashboard**: Manage pending, confirmed, and past visit schedules.
- **Light / Dark Mode**: Custom slate-navy & creamy visual theme with high-contrast Dark Mode support.

### B. Property Owner / Host Features
- **Host Dashboard**: Dedicated dashboard overviewing posted listings, total visit requests, and property metrics.
- **Add New Property**: Multi-step modal/form with Cloudinary image upload, space type selection, room pricing, amenities checklist, and address inputs.
- **Visit Request Management**: Review incoming visit requests from prospective tenants, with instant approval/rejection capability.

---

## 4. Technical Architecture Overview
- **Frontend**: React + Vite, Tailwind CSS with custom Stitch design system tokens, Axios, React Router DOM.
- **Backend**: Node.js, Express.js REST API.
- **Database**: MongoDB Atlas with Mongoose ODM.
- **Authentication**: JsonWebToken (JWT) with bcryptjs password hashing and role-based access control (`tenant`, `owner`).
- **File Storage**: Cloudinary integration via Multer for image uploads.
