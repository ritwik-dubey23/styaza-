# Technical Guidelines & Rules - Stayza

## 1. Codebase Boundaries & Constraints
- **Separation of Concerns**: Keep `frontend/` and `backend/` strictly separated with independent `package.json` files and environment variables.
- **Reference Folder Rules**: The `ref/` folder is strictly for code inspection and pattern reference. Never modify, rename, or write into `ref/`.
- **Secrets & Credentials**:
  - Never expose MongoDB URIs, JWT secrets, or Cloudinary API secrets in client-side code.
  - Store sensitive credentials strictly in `backend/.env`.
  - Store public API endpoints in `frontend/.env` using the `VITE_` prefix.

## 2. Technology Stack Enforcement
- **Frontend Framework**: React 18 with Vite.
- **Styling**: Vanilla CSS combined with Tailwind CSS utility classes configured according to Google Stitch tokens (`DESIGN.md`).
- **Icons**: Google Material Symbols Outlined stylesheet (`https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined`).
- **Typography**: Google Fonts (*Plus Jakarta Sans* for headers/pricing, *Inter* for body/amenities).
- **Backend Runtime**: Node.js with Express.js REST architecture.
- **Database**: MongoDB Atlas with Mongoose schemas.
- **Authentication**: JWT stateless authentication with bcryptjs password hashing.

## 3. Error Handling & Quality Standards
- All asynchronous controller functions must be wrapped in try/catch or async handler middleware.
- API responses must maintain a standardized JSON envelope:
  ```json
  { "success": true, "data": { ... } }
  { "success": false, "message": "Error description" }
  ```
- Always log server-side stack trace errors without breaking client runtime execution.
- Maintain responsive mobile-first viewports (360px up to 1280px desktop displays).
