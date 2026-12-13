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
