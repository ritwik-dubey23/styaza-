# Stayza - Rental Discovery Platform 🏡

Stayza is a modern, high-trust hostel, PG, and co-living rental discovery platform tailored for young Indian college students and relocating working professionals.

---

## 📁 Project Structure

```
stayza/
├── PRD.md
├── Architecture.md
├── Rules.md
├── Phases.md
├── Design.md
├── Memory.md
├── README.md
│
├── frontend/             # React 18 + Vite + Tailwind CSS (Stitch UI)
└── backend/              # Node.js + Express REST API (MongoDB + JWT)
```

---

## 🚀 Quick Start Guide

### 1. Backend Setup
```bash
cd backend
npm install
node utils/seedData.js   # Seed initial listings & test users
npm run dev              # Runs Express API on http://localhost:5000
```

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev              # Runs Vite Client on http://localhost:5173
```

---

## 🗝️ Default Test Credentials (after seeding)
- **Tenant User**:
  - Email: `arjun@gmail.com`
  - Password: `password123`
- **Host / Owner User**:
  - Email: `rajesh.owner@gmail.com`
  - Password: `password123`
