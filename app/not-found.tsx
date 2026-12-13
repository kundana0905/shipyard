import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Product not found | ShipYard",
  description: "We could not find that item.",
};

export default function NotFound() {
  return (
    <main className="container">
      <div className="notfound">
        <h1 className="notfound-title">Product not found</h1>
        <p className="notfound-sub">We could not find that item.</p>
        <Link href="/" className="back-link">← Back to catalog</Link>
      </div>
    </main>
  );
}
