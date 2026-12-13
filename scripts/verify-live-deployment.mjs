import { readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { setTimeout as sleep } from "node:timers/promises";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const assetsDir = path.join(root, "public", "products");
const rawPagesUrl = process.env.PAGES_URL;

if (!rawPagesUrl) {
  throw new Error("PAGES_URL must be set to the deployed GitHub Pages URL");
}

const pagesUrl = new URL(rawPagesUrl);
const basePath = pagesUrl.pathname.replace(/\/+$/, "");
const siteRoot = new URL(`${basePath}/`, pagesUrl.origin);
const productImages = (await readdir(assetsDir))
  .filter((name) => name.endsWith(".svg"))
  .sort();

if (productImages.length === 0) {
  throw new Error(`No product SVGs found in ${assetsDir}`);
}

async function fetchWithRetry(url, attempts = 4) {
  let lastFailure = "unknown error";

  for (let attempt = 1; attempt <= attempts; attempt++) {
    try {
      const response = await fetch(url, {
        cache: "no-store",
        signal: AbortSignal.timeout(10000),
      });

      if (response.ok) {
        return response;
      }

      if (response.status !== 404 && response.status < 500) {
        throw new Error(`Unexpected HTTP ${response.status} for ${url}`);
      }

      lastFailure = `HTTP ${response.status}`;
    } catch (error) {
      if (!(error instanceof TypeError) && !(error instanceof DOMException)) {
        throw error;
      }

      lastFailure = error.message;
    }

    if (attempt < attempts) {
      console.log(`Retrying ${url} after ${lastFailure} (${attempt}/${attempts})`);
      await sleep(2000);
    }
  }

  throw new Error(`Could not verify ${url}: ${lastFailure}`);
}

async function fetchHtml(url) {
  const response = await fetchWithRetry(url);
  const contentType = response.headers.get("content-type") ?? "";

  if (!contentType.includes("text/html")) {
    throw new Error(`Expected HTML at ${url}, received ${contentType || "no content type"}`);
  }

  return response.text();
}

const catalogHtml = await fetchHtml(siteRoot);
const catalogImageTags = [...catalogHtml.matchAll(/<img\b[^>]*>/g)].map(
  ([tag]) => tag,
);

if (catalogImageTags.length !== productImages.length) {
  throw new Error(
    `Expected ${productImages.length} catalog images, found ${catalogImageTags.length}`,
  );
}

const firstImageTag = catalogImageTags[0];
const firstImageUrl = firstImageTag?.match(/\bsrc="([^"]+)"/)?.[1];
const firstImagePreloaded = firstImageUrl
  ? [...catalogHtml.matchAll(/<link\b[^>]*>/g)].some(
      ([tag]) =>
        tag.includes('rel="preload"') &&
        tag.includes(`href="${firstImageUrl}"`) &&
        tag.includes('fetchPriority="high"'),
    )
  : false;

if (!firstImageTag?.includes('fetchPriority="high"') || !firstImagePreloaded) {
  throw new Error("The live catalog's first product image is not preloaded at high priority");
}

if (
  catalogImageTags.slice(1).some((tag) => !tag.includes('loading="lazy"'))
) {
  throw new Error("The live catalog's remaining product images must be lazy-loaded");
}

for (const imageName of productImages) {
  const productId = path.basename(imageName, ".svg");
  const productUrl = new URL(`products/${productId}/`, siteRoot);
  const imagePath = `${basePath}/products/${imageName}`;
  const detailHtml = await fetchHtml(productUrl);

  if (!detailHtml.includes(`src="${imagePath}"`)) {
    throw new Error(
      `Live product page "${productId}" does not reference its GitHub Pages image`,
    );
  }

  const imageUrl = new URL(imagePath, pagesUrl.origin);
  const imageResponse = await fetchWithRetry(imageUrl, 3);
  const imageContentType = imageResponse.headers.get("content-type") ?? "";

  if (!imageContentType.includes("image/svg+xml")) {
    throw new Error(
      `Expected SVG for "${productId}", received ${imageContentType || "no content type"}`,
    );
  }

  console.log(`Verified ${productUrl.href} and ${imageUrl.href}`);
}

console.log(`Verified the live catalog and ${productImages.length} product detail pages.`);
