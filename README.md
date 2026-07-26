# DKN — Handmade Boutique Crafts, Bouquets & Gifts 🌸

A full-stack e-commerce web application built for **DKN** luxury handmade crafts, satin ribbon bouquets, organza hair accessories, Ferrero Rocher chocolate florals, and personalized gift hampers.

## Features

- **Full-Stack Architecture**: Powered by React 19, TanStack Router, TanStack Start, and Tailwind CSS.
- **Glassmorphism UI**: High-depth frosted glass design system with responsive layouts across mobile, tablet, and desktop.
- **Dual Portal Authorization**:
  - **Customer Portal**: Order history, order tracking, address book, wishlist, and custom quote requests.
  - **Admin Control Panel**: Real-time sales analytics, inventory management, product creation/editing, and order status workflow updates.
- **Dynamic Header & Navigation**:
  - Logo & Brand Name side-by-side (`DKN Boutique Crafts`).
  - Centered primary navigation links (**Home**, **Shop**, **Orders**).
  - Admin Panel link dynamically hidden until authenticated as an Administrator.
  - Dynamic **Login / Sign Up** button that switches to **Logout** upon authentication.

## Quick Start (Local Development)

```bash
# Install dependencies
npm install

# Start local dev server
npm run dev

# Production Build
npm run build
```

## Production Deployment

This project builds with Vite and Nitro for instant deployment to Cloudflare Pages, Vercel, Netlify, or Node.js SSR environments.
