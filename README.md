# NFTopia - NFT Marketplace (Full Stack)

This project is built from your original static NFT website and extended into a full-stack Node.js + Express + EJS + MongoDB application.

## Features

- Uses your original **HTML design**, **CSS (`style.css`)**, **images**, and **`script.js` JSON data**.
- All pages converted to **EJS templates** with shared `header` and `footer` partials.
- **Node.js + Express** backend with clean routing.
- **MongoDB CRUD** for NFTs:
  - Admin panel: `/nfts/admin`
  - Create, list, update, delete NFTs.
- **JSON + OOP JavaScript**:
  - `script.js` defines `nftData` JSON and helper functions.
  - `public/nfts-oop.js` defines `NftCard` and `NftGrid` classes to render:
    - Explore collection on `/explore` (inner page 1).
    - Trending collection on `/trending` (inner page 2).
- **Template engine**:
  - `views/partials/header.ejs` and `views/partials/footer.ejs` used across all pages.
- Responsive layout and interactive elements on all main pages.

## Quick Setup

```bash
npm install
npm run dev
```

By default, MongoDB connects to:

`mongodb://127.0.0.1:27017/nftopia`

Change it using the `MONGO_URI` environment variable if needed.

Then open:

- Home: http://localhost:3000
- Explore (DB + JSON): http://localhost:3000/explore
- Trending (JSON + OOP): http://localhost:3000/trending
- Plans: http://localhost:3000/plans
- History: http://localhost:3000/history
- Create NFT form: http://localhost:3000/create
- Admin CRUD panel: http://localhost:3000/nfts/admin
