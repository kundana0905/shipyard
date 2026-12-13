# ShipYard

A product-catalog storefront built with Next.js and TypeScript.

## Deployment and performance

- Live site: https://kundana0905.github.io/shipyard/
- Lighthouse Performance: 100 (mobile, PageSpeed Insights, December 13, 2026).
- [Live mobile Lighthouse report](https://pagespeed.web.dev/analysis/https-kundana0905-github-io-shipyard/rhtnhb317204td2puib9b0?form_factor=mobile)
- [Lighthouse screenshot](docs/lighthouse-performance-live.png)
- PageSpeed Insights reports no field data for this site yet; the score is from its mobile lab audit.

## Source and live-page evidence

- Catalog image priority and lazy loading: [`app/page.tsx`](app/page.tsx), [`app/components/ProductCard.tsx`](app/components/ProductCard.tsx)
- Product image dimensions, preload, and lazy-loaded reviews: [`app/products/[id]/page.tsx`](app/products/[id]/page.tsx)
- Self-hosted font: [`app/layout.tsx`](app/layout.tsx)
- Resilient states: [`app/loading.tsx`](app/loading.tsx), [`app/error.tsx`](app/error.tsx), [`app/not-found.tsx`](app/not-found.tsx)
- [Live catalog screenshot](docs/live-catalog-desktop.png) · [Live product detail screenshot](docs/live-product-detail-desktop.png)

## Run locally

```bash
npm install
npm run dev
```

## What it does

- Browse a responsive catalog of products.
- Open typed, statically generated detail pages.
- Uses `next/image`, self-hosted `next/font`, preloaded high-priority catalog and detail images, lazy-loaded reviews, and per-page metadata.
- Includes `app/loading.tsx`, a client-side retryable `app/error.tsx`, and `app/not-found.tsx`.

## Build

```bash
npm run build
npm run verify:export
```

The static site is generated in `out/` for GitHub Pages. The export check verifies
that every product detail page and image is generated under `/shipyard/`, and that
the first catalog image is preloaded with high fetch priority.
After publishing, the workflow checks the live catalog, product pages, and image
assets before the deployment job succeeds.
