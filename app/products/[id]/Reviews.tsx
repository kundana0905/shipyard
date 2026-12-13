interface ReviewsProps {
  productId: string;
}

export default function Reviews({ productId }: ReviewsProps) {
  const rating = productId === "pulse-buds" ? 4.9 : 4.8;

  return (
    <section className="reviews" aria-labelledby="reviews-title">
      <div>
        <p className="reviews-label">Customer feedback</p>
        <h2 id="reviews-title" className="reviews-title">Reviews</h2>
      </div>
      <div className="reviews-score">
        <strong>{rating}</strong>
        <span>★★★★★</span>
      </div>
      <p className="reviews-copy">
        Verified buyers praise the build quality, everyday comfort, and dependable performance.
      </p>
    </section>
  );
}
