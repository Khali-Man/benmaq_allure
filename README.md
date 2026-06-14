# Benmaq Allure — Luxury Jewelry Ecommerce

Production-ready React ecommerce for Benmaq Allure, Lagos-based luxury jewelry brand.

## Tech Stack
- **React 18** + **Vite 5**
- **TailwindCSS 3** — custom luxury design tokens
- **Framer Motion 11** — premium animations
- **React Router 6** — SPA routing
- **Lucide React** — minimal icons

## Getting Started

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build → dist/
```

## What's Inside

### 213 Real Products across 9 categories:
| Category             | Count |
|----------------------|-------|
| Rings                | 26    |
| Necklaces            | 36    |
| Earrings             | 38    |
| Jewelry Sets         | 44    |
| Bangles & Bracelets  | 8     |
| Accessories          | 10    |
| Scarves & Headwear   | 39    |
| Phone & Tech         | 3     |
| Organizers           | 8     |

### Pages
- **/** — Homepage: hero, collections, bestsellers, new arrivals carousel, trust section, reviews, gift section, CTA
- **/shop** — Full shop with filters (9 categories) + sort
- **/product/:id** — Product detail with zoom, related products
- **/checkout** — Full checkout + coupon (`BENMAQ10` = 10% off)

### Navigation
- **Mega Menu** — hover "Shop" to reveal all collections in a beautiful 3-column panel
- **Mobile** — animated drawer with accordion Shop submenu

### Logo
- Transparent PNG (white background removed)

## Deploy
```bash
npm run build
# Upload dist/ to Vercel, Netlify, or any static host
```
