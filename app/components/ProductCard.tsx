import Link from "next/link";
import Image from "next/image";
import { getProductImageSrc, type Product } from "../data/products";

export default function ProductCard({
  product,
  preload = false,
}: {
  product: Product;
  preload?: boolean;
}) {
  return (
    <Link href={`/products/${product.id}`} className="card" prefetch={false}>
      <div className="card-art" style={{ background: product.accent }}>
        <Image
          src={getProductImageSrc(product.image)}
          alt={product.name}
          width={460}
          height={345}
          className="card-img"
          sizes="(max-width: 560px) 100vw, 230px"
          preload={preload}
          loading={preload ? undefined : "lazy"}
          fetchPriority={preload ? "high" : undefined}
        />
      </div>
      <div className="card-body">
        <span className="card-category">{product.category}</span>
        <h2 className="card-name">{product.name}</h2>
        <p className="card-tagline">{product.tagline}</p>
        <span className="card-price">${product.price}</span>
      </div>
    </Link>
  );
}
