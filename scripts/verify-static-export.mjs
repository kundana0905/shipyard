import { access, readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const basePath = "/shipyard";
const assetsDir = path.join(root, "public", "products");
const exportDir = path.join(root, "out");
const sourceChecks = [
  ["app/loading.tsx", /Loading ShipYard/],
  ["app/error.tsx", /^["']use client["'];[\s\S]*onClick=\{reset\}/],
  ["app/not-found.tsx", /Product not found/],
  ["app/layout.tsx", /from ["']next\/font\/google["']/],
  ["app/components/ProductCard.tsx", /loading=\{preload \? undefined : ["']lazy["']\}/],
  ["app/products/[id]/page.tsx", /notFound\(\)/],
  [
    "app/products/[id]/page.tsx",
    /dynamic\(\(\) => import\(["']\.\/Reviews["']\)[\s\S]*preload[\s\S]*fetchPriority="high"/,
  ],
];
const productImages = (await readdir(assetsDir))
  .filter((name) => name.endsWith(".svg"))
  .sort();

if (productImages.length === 0) {
  throw new Error(`No product SVGs found in ${assetsDir}`);
}

for (const [file, requirement] of sourceChecks) {
  const contents = await readFile(path.join(root, file), "utf8");

  if (!requirement.test(contents)) {
    throw new Error(`Required ShipYard feature is missing from ${file}`);
  }
}

const catalogHtml = await readFile(path.join(exportDir, "index.html"), "utf8");
const catalogImageTags = [...catalogHtml.matchAll(/<img\b[^>]*>/g)].map(
  ([tag]) => tag,
);
const firstCatalogImageTag = catalogImageTags[0];
const firstCatalogImage = firstCatalogImageTag?.match(/\bsrc="([^"]+)"/)?.[1];

if (
  !firstCatalogImageTag ||
  !firstCatalogImage ||
  catalogImageTags.length !== productImages.length ||
  !firstCatalogImageTag.includes('fetchPriority="high"')
) {
  throw new Error(
    "The catalog must render all product images and prioritize its first image",
  );
}

const imagePreloaded = [...catalogHtml.matchAll(/<link\b[^>]*>/g)].some(
  ([tag]) =>
    tag.includes('rel="preload"') &&
    tag.includes(`href="${firstCatalogImage}"`) &&
    tag.includes('fetchPriority="high"'),
);

if (!imagePreloaded) {
  throw new Error(`The first catalog image is not preloaded: ${firstCatalogImage}`);
}

if (
  catalogImageTags.slice(1).some((tag) => !tag.includes('loading="lazy"'))
) {
  throw new Error("Catalog images after the LCP image must remain lazy-loaded");
}

for (const imageName of productImages) {
  const productId = path.basename(imageName, ".svg");
  const imageUrl = `${basePath}/products/${imageName}`;
  const detailHtmlPath = path.join(
    exportDir,
    "products",
    productId,
    "index.html",
  );
  const exportedImagePath = path.join(exportDir, "products", imageName);
  const detailHtml = await readFile(detailHtmlPath, "utf8");

  if (!catalogHtml.includes(`src="${imageUrl}"`)) {
    throw new Error(`Catalog is missing the GitHub Pages image URL ${imageUrl}`);
  }

  if (!detailHtml.includes(`src="${imageUrl}"`)) {
    throw new Error(
      `Product detail page "${productId}" is missing image URL ${imageUrl}`,
    );
  }

  const detailImageTag = [...detailHtml.matchAll(/<img\b[^>]*>/g)]
    .map(([tag]) => tag)
    .find((tag) => tag.includes(`src="${imageUrl}"`));
  const detailImagePreloaded = [...detailHtml.matchAll(/<link\b[^>]*>/g)].some(
    ([tag]) =>
      tag.includes('rel="preload"') &&
      tag.includes(`href="${imageUrl}"`) &&
      tag.includes('fetchPriority="high"'),
  );

  if (!detailImageTag?.includes('fetchPriority="high"') || !detailImagePreloaded) {
    throw new Error(
      `Product detail page "${productId}" must preload its high-priority image`,
    );
  }

  await access(exportedImagePath);
}

console.log(
  `Verified catalog and ${productImages.length} product detail pages with existing GitHub Pages image assets.`,
);
