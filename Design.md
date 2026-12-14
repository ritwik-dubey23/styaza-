# Visual Design System Specification - Stayza

Based on the Google Stitch Design Tokens (`hostelfinder_clean_slate/DESIGN.md`).

## 1. Color Palette

### Core Palette
- **Canvas / Surface Background**: `#F8FAFC` (Cool slate tint base, reducing glare)
- **Primary Accent / Navy**: `#0F172A` (Slate Navy - structural headers, primary buttons, bottom bars)
- **Secondary / Mint Teal**: `#0D9488` / `#10B981` (Verification tokens, zero brokerage tags, instant call buttons)
- **Tertiary / Warm Amber**: `#F59E0B` / `#F97316` (Urgency callouts, star ratings, zero deposit highlights)
- **Card Fill**: `#FFFFFF` (Surface Container Lowest)
- **Hairline Dividers**: `#E2E8F0` / `#CBD5E1`

### Dark Mode Adaptations
- **Dark Surface Background**: `#0F172A`
- **Dark Card Fill**: `#1E293B`
- **Dark Borders**: `#334155`
- **Dark Text Primary**: `#F8FAFC`
- **Dark Text Secondary**: `#94A3B8`
- **Dark Accent Teal**: `#14B8A6`

---

## 2. Typography
- **Primary Display & Prices**: *Plus Jakarta Sans* (`font-headline-*`, `font-price-display`)
- **Body & Amenities**: *Inter* (`font-body-*`, `font-caption`)
- **Icons**: *Google Material Symbols Outlined*

---

## 3. Elevation & Shadows
- **Level 0 (Flat)**: Sub-panels (`#F8FAFC` or `#F1F5F9`)
- **Level 1 (Card Rest)**: Property listing cards with `shadow-[0_4px_16px_rgba(0,0,0,0.04)]`
- **Level 2 (Modals & Popovers)**: Dropdowns & Modals with `shadow-[0_10px_25px_rgba(0,0,0,0.1)]`
- **Level 3 (Fixed Chrome)**: Frosted glass navbar (`backdrop-blur-xl` with `rgba(248, 250, 252, 0.9)`)

---

## 4. Key Component Specifications
- **Hero Banner**: High-resolution modern interior/room photo with smooth gradient overlay (`bg-gradient-to-r from-slate-900/80 to-slate-900/40`).
- **Trust Badges**:
  - *Girls PG*: Soft Teal pill (`#F0FDFA`), `#0D9488` text with verified shield icon.
  - *Direct Owner*: Emerald badge (`#0D9488`).
  - *Zero Brokerage*: Amber badge (`#FEF3C7`), `#B45309` text.
- **Price Format**: Tabular numbers for clean column layout (`₹11,500/month`).
