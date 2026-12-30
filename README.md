# MY JIO STORE – Katihar, Bihar (QR Landing Page)

A clean, fast, mobile-first QR landing page for **My Jio Store – Katihar, Bihar**. Customers scan a single QR code in-store and immediately see four one-tap actions—no scrolling required on mobile.

**Live URL:** `https://test.printable3d.store`

## What's Inside

1. **Compact Header** — Jio badge, store name, and location.
2. **Store Identity** — Round storefront photo badge (`assets/storefront.jpg`) with `MY JIO STORE · Katihar, Bihar · Welcome to our store!`.
3. **Google Review Card (First & Most Prominent)** — Official Google logo, 5 stars, and direct `Review` button.
4. **Social Media Cards (Equal Size & Alignment)** — In exact order:
   - **Instagram** — `Follow`
   - **Facebook** — `Follow`
   - **YouTube** — `Subscribe`
5. **Compact Footer** — Store name, location, and thank-you message.

## Project Structure

```text
├── assets/
│   └── storefront.jpg   # Actual My Jio Store Katihar storefront photo
├── index.html           # Semantic HTML5 markup, SEO tags & inline SVG icons
├── styles.css           # Mobile-first Jio blue & white theme + animations
├── config.js            # Single file to edit text, images & destination URLs
├── app.js               # Applies STORE_CONFIG safely to the page DOM
├── .gitignore
└── README.md
```

## Quick Customization

Edit [config.js](config.js) to update:
- `storeName`, `location`, `welcomeText`, `storefrontImage`
- `googleReview.url` and button label
- `socialSection.cards.instagram`, `facebook`, and `youtube` URLs and labels
- `footer` text

All external links automatically open in a new tab with `target="_blank"` and `rel="noopener noreferrer"`.

## Local Preview

Run a lightweight local static server from the project folder:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser (or use DevTools device mode to test Android/iPhone screen sizes).

## Deployment

Since this is a pure static site (HTML, CSS, JS + one image), you can deploy all files directly to any static host with HTTPS enabled (Cloudflare Pages, Netlify, Vercel, GitHub Pages, or your web server) and point `test.printable3d.store` to it.

## Highlights

- Mobile-first & above-the-fold optimized (320px+ with safe-area support)
- Zero frameworks, zero backend, zero paid APIs
- Subtle staggered entrance animations respecting `prefers-reduced-motion`
- No fake ratings, popups, logins, or auto-follow scripts
