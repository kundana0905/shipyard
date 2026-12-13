import { access, readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const basePath = "/shipyard";
const assetsDir = path.join(root, "public", "products");
const exportDir = path.join(root, "out");
const productImages = (await readdir(assetsDir))
  .filter((name) => name.endsWith(".svg"))
  .sort();

if (productImages.length === 0) {
  throw new Error(`No product SVGs found in ${assetsDir}`);
}

const catalogHtml = await readFile(path.join(exportDir, "index.html"), "utf8");
const firstCatalogImageTag = catalogHtml.match(/<img\b[^>]*>/)?.[0];
const firstCatalogImage = firstCatalogImageTag?.match(/\bsrc="([^"]+)"/)?.[1];

if (
  !firstCatalogImageTag ||
  !firstCatalogImage ||
  !firstCatalogImageTag.includes('fetchPriority="high"')
) {
  throw new Error("The first catalog image must be rendered with high fetch priority");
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

  await access(exportedImagePath);
}

console.log(
  `Verified catalog and ${productImages.length} product detail pages with existing GitHub Pages image assets.`,
);
