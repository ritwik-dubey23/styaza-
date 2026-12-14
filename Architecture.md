# System Architecture Document - Stayza

## 1. System Overview
Stayza follows a decoupled Client-Server REST architecture:
- **Client Tier**: Single Page Application (SPA) built with React 18 + Vite, styled using Tailwind CSS configured with Google Stitch design system tokens.
- **Server Tier**: Node.js + Express REST API providing secure stateless JSON endpoints.
- **Database Tier**: MongoDB Cloud Atlas accessed via Mongoose ODM schemas.
- **Storage Tier**: Cloudinary CDN for handling property images.

---

## 2. Directory Structure

```
stayza/
├── PRD.md
├── Architecture.md
├── Rules.md
├── Phases.md
├── Design.md
├── Memory.md
├── README.md
├── .gitignore
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── MobileNav.jsx
│   │   │   ├── PropertyCard.jsx
│   │   │   ├── FilterModal.jsx
│   │   │   ├── ScheduleVisitModal.jsx
│   │   │   └── Toast.jsx
│   │   ├── context/
│   │   │   ├── AuthContext.jsx
│   │   │   └── ThemeContext.jsx
│   │   ├── pages/
│   │   │   ├── HomePage.jsx
│   │   │   ├── PropertyDetailsPage.jsx
│   │   │   ├── OwnerDashboard.jsx
│   │   │   ├── LoginPage.jsx
│   │   │   ├── SignupPage.jsx
│   │   │   ├── SavedPropertiesPage.jsx
│   │   │   ├── MyVisitsPage.jsx
│   │   │   ├── ProfilePage.jsx
│   │   │   └── SettingsPage.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env
│   ├── vite.config.js
│   └── package.json
│
├── backend/
│   ├── config/
│   │   ├── db.js
│   │   └── cloudinary.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── listingController.js
│   │   ├── visitController.js
│   │   └── userController.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   ├── errorHandler.js
│   │   └── uploadMiddleware.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Listing.js
│   │   ├── Visit.js
│   │   └── Review.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── listingRoutes.js
│   │   ├── visitRoutes.js
│   │   └── userRoutes.js
│   ├── utils/
│   │   ├── generateToken.js
│   │   └── seedData.js
│   ├── .env
│   ├── server.js
│   └── package.json
│
└── ref/ (REFERENCE ONLY)
```

---

## 3. Database Schemas (Mongoose)

### User Schema (`User.js`)
- `name`: String (Required)
- `email`: String (Required, Unique)
- `password`: String (Hashed via bcryptjs)
- `role`: String (`tenant` | `owner`, Default: `tenant`)
- `phone`: String
- `avatar`: String
- `savedProperties`: Array of ObjectId refs to `Listing`
- `createdAt`: Date

### Listing Schema (`Listing.js`)
- `title`: String (Required)
- `description`: String
- `spaceType`: String (`Boys PG` | `Girls PG` | `Co-Living` | `Flat`)
- `price`: Number (Monthly rent)
- `deposit`: Number
- `location`: String (Area/Locality)
- `city`: String (Default: `Bengaluru`)
- `address`: String
- `distanceText`: String (e.g. `2.4 km away`)
- `transitText`: String (e.g. `300m to Metro`)
- `images`: Array of `{ url: String, filename: String }`
- `sharingOptions`: Array of `{ type: String, price: Number }`
- `amenities`: Array of String
- `foodIncluded`: Boolean
- `foodMenu`: `{ breakfast: String, lunch: String, dinner: String }`
- `verified`: Boolean (Default: true)
- `zeroBrokerage`: Boolean (Default: true)
- `rating`: Number (Default: 4.8)
- `reviewsCount`: Number (Default: 42)
- `owner`: ObjectId ref to `User`
- `createdAt`: Date

### Visit Schema (`Visit.js`)
- `listing`: ObjectId ref to `Listing` (Required)
- `user`: ObjectId ref to `User` (Tenant)
- `owner`: ObjectId ref to `User` (Host)
- `visitDate`: Date (Required)
- `visitTime`: String (e.g. `11:00 AM`)
- `status`: String (`pending` | `confirmed` | `cancelled`)
- `contactPhone`: String
- `notes`: String
- `createdAt`: Date

---

## 4. REST API Endpoint Mapping
- `POST /api/auth/register` - Create new user account (Tenant or Owner)
- `POST /api/auth/login` - Authenticate user & receive JWT token
- `GET /api/auth/me` - Get current authenticated user profile
- `GET /api/listings` - Search & filter listings (query params: `search`, `spaceType`, `minPrice`, `maxPrice`, `food`)
- `GET /api/listings/:id` - Detailed property view
- `POST /api/listings` - Create property (Owner protected)
- `PUT /api/listings/:id` - Update property (Owner protected)
- `DELETE /api/listings/:id` - Delete property (Owner protected)
- `POST /api/visits` - Submit schedule visit request (Tenant protected)
- `GET /api/visits/user` - Fetch tenant scheduled visits
- `GET /api/visits/owner` - Fetch host visit requests
- `PATCH /api/visits/:id/status` - Approve/Cancel visit schedule (Owner protected)
- `POST /api/users/saved` - Toggle bookmark saved listing
- `GET /api/users/saved` - Fetch user saved properties
