---
name: HostelFinder Clean Slate
colors:
  surface: '#f7f9fb'
  surface-dim: '#d8dadc'
  surface-bright: '#f7f9fb'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f4f6'
  surface-container: '#eceef0'
  surface-container-high: '#e6e8ea'
  surface-container-highest: '#e0e3e5'
  on-surface: '#191c1e'
  on-surface-variant: '#45464d'
  inverse-surface: '#2d3133'
  inverse-on-surface: '#eff1f3'
  outline: '#76777d'
  outline-variant: '#c6c6cd'
  surface-tint: '#565e74'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#131b2e'
  on-primary-container: '#7c839b'
  inverse-primary: '#bec6e0'
  secondary: '#006a61'
  on-secondary: '#ffffff'
  secondary-container: '#86f2e4'
  on-secondary-container: '#006f66'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#2a1700'
  on-tertiary-container: '#b87500'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dae2fd'
  primary-fixed-dim: '#bec6e0'
  on-primary-fixed: '#131b2e'
  on-primary-fixed-variant: '#3f465c'
  secondary-fixed: '#89f5e7'
  secondary-fixed-dim: '#6bd8cb'
  on-secondary-fixed: '#00201d'
  on-secondary-fixed-variant: '#005049'
  tertiary-fixed: '#ffddb8'
  tertiary-fixed-dim: '#ffb95f'
  on-tertiary-fixed: '#2a1700'
  on-tertiary-fixed-variant: '#653e00'
  background: '#f7f9fb'
  on-background: '#191c1e'
  surface-variant: '#e0e3e5'
typography:
  headline-xl:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-xl-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 26px
    fontWeight: '700'
    lineHeight: 32px
    letterSpacing: -0.015em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
    letterSpacing: -0.015em
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 24px
  price-display:
    fontFamily: Plus Jakarta Sans
    fontSize: 22px
    fontWeight: '800'
    lineHeight: 26px
    letterSpacing: -0.02em
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  body-sm:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 18px
  label-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 18px
  label-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
  caption:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: '500'
    lineHeight: 14px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1rem
  gutter-desktop: 1.5rem
  margin: 1rem
  margin-desktop: 2.5rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2rem
---

## Brand & Style

The design system establishes a high-trust, high-utility marketplace tailored to young Indian college students and relocating working professionals seeking verified shared accommodations. The visual personality balances institutional credibility (eliminating the anxiety of rental scams and hidden brokerages) with an energetic, modern mobile-first consumer experience.

The design movement combines **Modern High-Clarity Functionalism** with subtle **Tactile Tonal Depth**. Clean white planes are anchored by precise hairline dividers, vibrant trust signals, and micro-surfaces. The UI feels brisk, direct, and unpretentious—delivering high data density (sharing configurations, food menus, deposit terms, immediate metro access) without visual clutter.

## Colors

The palette employs authoritative deep slate tones balanced by crisp verification accents and high-conversion warmth:

- **Primary (`#0F172A`)**: Slate Navy serves as the structural foundation for prominent typography, primary booking buttons, bottom bar states, and critical headers. It avoids generic corporate blues in favor of grounded stability.
- **Secondary (`#0D9488` / `#10B981`)**: Deep Emerald and Mint Teal denote verification tokens, "Zero Brokerage" tags, amenities confirmed via physical inspection, and positive availability states.
- **Tertiary (`#F59E0B` / `#F97316`)**: Warm Amber and Coral drive high-intent actions, star ratings, instant visit scheduling, and urgency callouts (e.g., "1 bed left in Triple Sharing").
- **Neutral Surface (`#F8FAFC`)**: Canvas base tinted subtly with cool slate, reducing glare during prolonged browsing while differentiating from `#FFFFFF` card surfaces.
- **Borders & Dividers**: Hairline borders use `#E2E8F0` on light backgrounds and `#CBD5E1` for actionable card outlines.

## Typography

The type system pairs **Plus Jakarta Sans** for headlines, labels, and price numerals with **Inter** for descriptions and specs:

- **Tabular Figures for Currency**: All price components use tabular figures (`font-variant-numeric: tabular-nums`) to guarantee clean column alignment of Indian Rupee values (`₹7,500/mo`).
- **Badge & Chip Legibility**: Amenity labels (AC, Geyser, Attached Washroom, 3 Times Food) are styled in `label-sm` with tight letter spacing for dense card scanning.
- **Hierarchy Scaling**: Property listing card titles are capped at `headline-sm` on mobile viewports to prevent wrapping across more than two lines when displaying localized locality titles (e.g., "Zolo Stays, Near Christ College Main Gate, Koramangala").

## Layout & Spacing

A strict **8-point spatial system** governs all distances, scaling down to a 4px sub-grid for badge padding and inline icon offsets:

- **Mobile Viewport (360px – 639px)**: Single-column stack with `1rem` (16px) margins. Sticky bottom action bar fixed at 64px height with safe area inset support. Sticky horizontal category filter strip scrolls edge-to-edge with negative margin breakout.
- **Tablet Viewport (640px – 1023px)**: 6-column fluid grid with 16px gutters and 24px margins. Search cards scale to 2-column masonry layouts.
- **Desktop Viewport (≥ 1024px)**: 12-column layout capped at 1280px max-width with 24px gutters. Split-screen desktop view: left 7 columns contain scrollable listings, right 5 columns lock a sticky interactive neighborhood/transit map.

## Elevation & Depth

Visual hierarchy uses **tonal elevation combined with ultra-soft ambient drop shadows** to ensure listings pop against `#F8FAFC`:

- **Level 0 (Flat)**: Sub-panels, spec comparisons, inactive filter pills, and table headers sit directly on `#F8FAFC` or `#F1F5F9`.
- **Level 1 (Card Rest)**: Property listing cards and verified owner highlights use `#FFFFFF` fill with a `1px` border in `#E2E8F0` and shadow `0 1px 3px 0 rgba(15, 23, 42, 0.04), 0 1px 2px -1px rgba(15, 23, 42, 0.04)`.
- **Level 2 (Card Hover & Modals)**: Active cards and dropdown popovers elevate with shadow `0 10px 15px -3px rgba(15, 23, 42, 0.07), 0 4px 6px -4px rgba(15, 23, 42, 0.05)`.
- **Level 3 (Fixed Chrome)**: Bottom navigation bar and sticky booking drawer utilize a frosted glass backdrop filter (`backdrop-blur-md` with `rgba(255, 255, 255, 0.92)`) bounded by a top border of `#E2E8F0`.

## Shapes

The system implements `roundedness: 2` (base 8px / 0.5rem radius) to maintain a modern, friendly consumer-app aesthetic without looking cartoonish:

- **Listing Cards & Modals**: `16px` (`rounded-xl` / 1rem to 1.5rem equivalent) for an approachable, self-contained surface look.
- **Buttons & Input Fields**: `8px` (`rounded-md` / 0.5rem) to ensure crisp, clickable boundaries.
- **Pills & Badges**: Fully rounded (`9999px`) for tags such as "Zero Brokerage", "Boys", "Girls", "Unisex", and "Food Included".
- **Image Thumbnails**: `12px` rounded corners with inner borders (`inset 0 0 0 1px rgba(0,0,0,0.06)`) to crisp up photos of PG rooms.

## Components

### Buttons
- **Primary Action (Call Owner / Book Visit)**: High-contrast `#0F172A` background with `#FFFFFF` text. Minimum height `48px` on mobile, `font-weight: 600`.
- **Accent / Instant Action (Pay Token / Chat on WhatsApp)**: Emerald green `#0D9488` with white text, or pure white with `#0D9488` border and text for secondary verification steps.
- **Tertiary / Utility**: Ghost button with transparent background, `#475569` text, and subtle `#E2E8F0` hover state.

### Filter Chips & Tags
- **Selection Chips**: 36px touch height, pill-shaped. Inactive: `#FFFFFF` background with `#CBD5E1` outline and `#334155` text. Active: `#0F172A` background with `#FFFFFF` text.
- **Trust Badges**:
  - *Direct from Owner*: Soft teal background (`#F0FDFA`), `#0D9488` text, accompanied by a verified check icon.
  - *Zero Brokerage*: Soft amber background (`#FEF3C7`), `#B45309` text, bold weight.
  - *Sharing Badges (Single, Double, 3+)*: Neutral slate fill (`#F1F5F9`) with `#475569` text.

### Listing Cards
- Composed of an image carousel (aspect ratio 4:3 on mobile, 16:10 on desktop) with heart bookmark icon anchored top-right.
- Price block formats INR prominently (`₹8,500` / mo) followed by sharing type.
- Micro-address string (e.g., "500m from Sony World Signal, Koramangala") truncates at 1 line with a distance-to-transit icon.
- Owner presence indicator: "Listed by Owner (Sunil Kumar) • Responds in 15 mins".

### Input Fields
- Height 48px to satisfy minimum mobile touch requirements. Border `1px solid #CBD5E1`, transition to `2px solid #0D9488` on focus with subtle teal focus ring.
- Search bar incorporates a leading location pinpoint icon, intuitive Indian landmark placeholders ("Search by college, tech park, or metro station"), and a trailing instant-clear button.

### Bottom Navigation & Sticky Floating Bar
- **Mobile Bottom Navigation**: 4 destinations (Explore, Saved, Schedule, Profile). Height 56px + bottom safe-area.
- **Listing View Quick-Action Drawer**: Fixed bottom floating sheet containing price per month on the left and a 2-button action cluster on the right: "Chat" (outline) and "Contact Owner" (solid `#0F172A`).