# ShipYard

A product-catalog storefront built with Next.js and TypeScript.

## Deployment and performance

- Live site: https://kundana0905.github.io/shipyard/
- Lighthouse Performance: 96 (mobile, production static export)
- The audit loaded all 7 product SVGs with 0 failed network requests.
- [Lighthouse screenshot](docs/lighthouse-performance.png)
- [Full Lighthouse HTML report](docs/lighthouse-report.report.html) · [JSON report](docs/lighthouse-report.report.json)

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
