import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProduct, getProductImageSrc, products } from "../../data/products";

const Reviews = dynamic(() => import("./Reviews"), {
  loading: () => (
    <div className="reviews-loading" role="status" aria-live="polite">
      Loading reviews…
    </div>
  ),
});

export function generateStaticParams() {
  return products.map((product) => ({ id: product.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const product = getProduct(id);

  if (!product) {
    return { title: "Product not found | ShipYard" };
  }

  return {
    title: `${product.name} | ShipYard`,
    description: product.tagline,
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getProduct(id);

  if (!product) {
    notFound();
  }

  return (
    <main className="container">
      <Link href="/" className="back-link">← Back to catalog</Link>
      <article className="detail">
        <div className="detail-art" style={{ background: product.accent }}>
          <Image
            src={getProductImageSrc(product.image)}
            alt={product.name}
            width={620}
            height={520}
            className="detail-img"
            sizes="(max-width: 760px) 100vw, 560px"
            preload
            fetchPriority="high"
          />
        </div>
        <div className="detail-body">
          <span className="card-category">{product.category}</span>
          <h1 className="detail-name">{product.name}</h1>
          <p className="detail-tagline">{product.tagline}</p>
          <span className="detail-price">${product.price}</span>
          <p className="detail-desc">{product.description}</p>
          <h2 className="detail-specs-title">Specs</h2>
          <ul className="detail-specs">
            {product.specs.map((spec) => (
              <li key={spec}>{spec}</li>
            ))}
          </ul>
        </div>
      </article>
      <Reviews productId={product.id} />
    </main>
  );
}
