# Paras Rentals — Frontend

React 19 + Vite (rolldown-vite) + Tailwind CSS frontend with build-time Static Site Generation (SSG) via `vite-react-ssg` and per-page SEO via `react-helmet-async`.

## Environment Variables

Create a `.env` file in `Paras-rentals/` (or configure these in Vercel Project Settings):

| Variable | Description | Example |
| --- | --- | --- |
| `VITE_BASE_URL` | Backend API base URL (must expose `GET /api/user/cars`) | `https://your-backend.vercel.app` |
| `VITE_CURRENCY` | Currency symbol displayed next to prices | `₹` |

> **Note:** Because `vite-react-ssg` declares `react-router-dom` v6 as an optional peer dependency while this project uses v7, install dependencies with:
> ```bash
> npm install --legacy-peer-deps
> ```

## Local Development

```bash
cd Paras-rentals
npm install --legacy-peer-deps
npm run dev
```

## Build (SSG Prerendering)

```bash
npm run build
```

This runs `vite-react-ssg build`, which:
- Prerenders all static public routes: `/`, `/cars`, `/about-us`, `/inquiry`, `/coupons`, `/sitemap`
- Queries `${VITE_BASE_URL}/api/user/cars` at build time and prerenders `/car-details/<id>` for every available car
- Outputs nested HTML files (`dist/index.html`, `dist/cars/index.html`, `dist/car-details/<id>/index.html`, etc.)

If `VITE_BASE_URL` is not set or the backend is unreachable during the build, static pages still prerender and a warning is logged that `/car-details/:id` prerendering was skipped.

## Preview Locally

```bash
npm run preview
```

## Generate Sitemap

```bash
VITE_BASE_URL=https://your-backend.vercel.app npm run generate-sitemap
```

This regenerates `public/sitemap.xml` with `https://www.paras-car-rentals.shop` URLs, today's `lastmod` date, and one `/car-details/<id>` entry per car returned by the API.

## Adding a New Car & Regenerating Its Page

1. Add the new car in the **Owner Dashboard** (`/owner/add-car`) and ensure it is marked **Available**.
2. Trigger a **redeploy** on Vercel (or run `npm run generate-sitemap && npm run build` locally) so the new `/car-details/<id>` HTML page and sitemap entry are generated.
