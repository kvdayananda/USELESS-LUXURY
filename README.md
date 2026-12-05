# USELESS™ — *Nothing Ordinary. Nothing Necessary.*

A single-brand, modern editorial luxury e-commerce experience for **USELESS™** (*"The World's Most Useless Company"*), built for a UI/UX design competition.

---

## 1. Brand Concept

**USELESS™** is a fictional luxury maison devoted exclusively to exquisitely crafted, numbered objects engineered to solve no problem whatsoever. Every product, collection, metric, and certificate is 100% single-brand (`USELESS™`) with zero third-party vendors, backends, or real payment processing.

---

## 2. Technologies

- **React 19** & **Vite 8** (JavaScript)
- **Tailwind CSS 3** (Warm Ivory `#F4F0E8`, Deep Espresso `#171713`, Muted Olive `#73765B`, Champagne Brass `#B69A65`, Pure White `#FFFFFF`, Soft Stone `#D9D2C5`, Dark Espresso `#25251F`, **Manrope** `400–800`)
- **Framer Motion** (UI transitions, modals, drawers, `<MotionConfig reducedMotion="user">`)
- **GSAP + ScrollTrigger** (editorial scroll reveals with `prefers-reduced-motion` support)
- **Three.js + OrbitControls** (lazy-loaded interactive 360° 3D product viewer)
- **Lucide React** (minimalist iconography)

---

## 3. Features

- **Announcement Bar & Sticky Navbar** with active-section tracking, Bag counter, and mobile menu
- **Cinematic Hero** featuring `USL-001` **Bottled Silence** with scroll parallax
- **Brand Philosophy** & **4 Exclusive USELESS™ Collections** (`Useless Essentials`, `Invisible Collection`, `Nothing Collection`, `Unfinished Collection`)
- **Filterable Product Catalogue** with Quick View modal and **360° 3D Viewer**
- **Useless Product Generator** on Dark Espresso surface
- **Uselessness Meter** with animated `scaleX` progress bars and satirical metric disclosure
- **Luxury Reveal** featuring `USL-005` **Nothing Box**
- **Fictional Patron Testimonials**, **Nothing Club** demo form, **Certificate of Nothing** (with `@media print`), and **Slide-Over Acquisition Bag Drawer**

---

## 4. Product Catalogue & INR Pricing

All products are centralized in `src/data/products.js`:

| ID | Product | Collection | Price (INR) |
| :--- | :--- | :--- | :---: |
| `USL-001` | **Bottled Silence** | `essentials` | `₹999` |
| `USL-002` | **Premium Air** | `essentials` | `₹1,499` |
| `USL-003` | **Invisible Umbrella** | `invisible` | `₹2,499` |
| `USL-004` | **Unfinished Notebook** | `unfinished` | `₹799` |
| `USL-005` | **Nothing Box** | `nothing` | `₹1,999` |
| `USL-006` | **Portable Shadow** | `invisible` | `₹1,299` |

---

## 5. Folder Structure

```text
D:\USELESS-LUXURY\
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.js
├── public/
│   ├── favicon.svg
│   ├── og-image.png
│   ├── og-image.svg
│   ├── robots.txt
│   ├── sitemap.xml
│   └── images/products/        # 1200x900 4:3 WebP studio product renders
├── tests/
│   └── audit.test.mjs          # Node built-in test suite
└── src/
    ├── App.jsx
    ├── index.css
    ├── context/
    ├── hooks/                  # useCart.js, useDialogFocus.js
    ├── data/                   # products.js, collections.js, testimonials.js, navigation.js
    ├── utils/                  # animations.js, gsapConfig.js, formatters.js
    └── components/
        ├── common/             # Button, Badge, SectionHeader, LuxuryVisual, ProductCard, Product3DViewer
        ├── layout/             # AnnouncementBar, Navbar, CartDrawer, Footer
        └── sections/           # Hero, BrandPhilosophy, Collections, ProductCatalog, etc.
```

---

## 6. Local Setup & Scripts

```powershell
cd D:\USELESS-LUXURY
npm install
npm run dev
```

Available scripts from `package.json`:

```powershell
npm run dev      # Start Vite development server
npm run lint     # Run oxlint across src/
npm run test     # Run automated Node verification tests
npm run build    # Build production bundle to dist/
npm run preview  # Preview the production build locally
```

---

## 7. Interactive 3D Viewer & Image Assets

- **3D Viewer (`src/components/common/Product3DViewer.jsx`)**: Lazy-loaded via `React.lazy` so Three.js does not block initial page load. Builds six distinct procedural Three.js models (`USL-001`–`USL-006`) with on-demand `requestAnimationFrame` rendering, DPR capped at `<= 2`, `OrbitControls` (mouse drag, trackpad two-finger/pinch gestures, mobile touch), **Left / Right / Zoom In / Zoom Out / Pause / Resume / Reset View / Add to Bag / Close** controls, WebGL static fallback, and full GPU resource disposal on unmount.
- **Product Images (`public/images/products/`)**: All six `1200 × 900` 4:3 `.webp` renders (`bottled-silence.webp`, `premium-air.webp`, `invisible-umbrella.webp`, `unfinished-notebook.webp`, `nothing-box.webp`, `portable-shadow.webp`).

---

## 8. Cart Frontend Simulation

- Managed via `CartContext.jsx` + `src/hooks/useCart.js` with `localStorage` persistence (`useless_maison_cart_v1`).
- Demo checkout explicitly states: *"Nothing Has Been Dispatched. No payment was processed and no parcel will arrive."*

---

## 9. SEO Configuration & Deployment Preparation

- `index.html` includes `USELESS™ | Nothing Ordinary. Nothing Necessary.`, meta description, `#F4F0E8` theme color, and `1200 × 630` PNG Open Graph / Twitter Card metadata (`/og-image.png`).
- Before deploying to a live domain, replace `https://YOUR_PRODUCTION_DOMAIN/` placeholders in `index.html`, `public/robots.txt`, and `public/sitemap.xml` with your actual production URL.

---

## 10. Known Limitations

- Frontend-only demonstration: no backend, database, user accounts, or payment gateway.
- Automated headless Chrome / Lighthouse runs require an active Chrome remote-debugging session (`chrome://inspect/#remote-debugging`).
