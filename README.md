# ShipYard

A product-catalog storefront built with Next.js and TypeScript.

- Live site: https://kundana0905.github.io/shipyard/
- Lighthouse Performance: 96 (mobile)

## Run locally

```bash
npm install
npm run dev
```

## What it does

- Browse a responsive catalog of products.
- Open typed, statically generated detail pages.
- Uses optimized images, self-hosted fonts, lazy-loaded reviews, and per-page metadata.
- Includes loading, error, and not-found states.

## Build

```bash
npm run build
npm run verify:export
```

The static site is generated in `out/` for GitHub Pages. The export check verifies
that every product detail page is generated and that its product image is present
at the `/shipyard/` asset path used by the project site.
