export interface Product {
  id: string;
  name: string;
  tagline: string;
  price: number;
  category: "Sneakers" | "Audio" | "Wearables" | "Gadgets";
  emoji: string;
  accent: string;
  image: string;
  description: string;
  specs: string[];
}

export function getProductImageSrc(src: string): string {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${src}`;
}

export const products: Product[] = [
  {
    id: "wave-runner",
    name: "Wave Runner",
    tagline: "Everyday running sneakers built for long miles.",
    price: 129,
    category: "Sneakers",
    emoji: "👟",
    accent: "#6c8cff",
    image: "/products/wave-runner.svg",
    description: "A lightweight daily trainer with a springy foam midsole and a breathable knit upper.",
    specs: ["Knit upper", "Foam midsole", "320g per shoe", "Unisex sizing"],
  },
  {
    id: "pulse-buds",
    name: "Pulse Buds",
    tagline: "Wireless earbuds with deep, clean bass.",
    price: 89,
    category: "Audio",
    emoji: "🎧",
    accent: "#a06cff",
    image: "/products/pulse-buds.svg",
    description: "Compact earbuds with active noise cancellation and an eight-hour battery.",
    specs: ["Active noise cancellation", "8h battery", "USB-C case", "IPX4 sweatproof"],
  },
  {
    id: "trail-messenger",
    name: "Trail Messenger",
    tagline: "A tough, organized bag for daily commutes.",
    price: 74,
    category: "Gadgets",
    emoji: "🎒",
    accent: "#f6a85b",
    image: "/products/trail-messenger.svg",
    description: "A weather-resistant messenger bag with padded sleeves and quick-access storage.",
    specs: ["18L capacity", "Padded laptop sleeve", "Weather-resistant", "Recycled shell"],
  },
  {
    id: "orbit-watch",
    name: "Orbit Watch",
    tagline: "Stay active with a clear, all-day display.",
    price: 159,
    category: "Wearables",
    emoji: "⌚",
    accent: "#5bd0b3",
    image: "/products/orbit-watch.svg",
    description: "An everyday fitness watch with guided workouts and a comfortable, water-resistant band.",
    specs: ["Heart-rate tracking", "7-day battery", "GPS", "5 ATM water resistance"],
  },
  {
    id: "studio-cans",
    name: "Studio Cans",
    tagline: "Detailed over-ear sound for focused listening.",
    price: 149,
    category: "Audio",
    emoji: "🎵",
    accent: "#ee6b85",
    image: "/products/studio-cans.svg",
    description: "Comfortable over-ear headphones tuned for clear vocals, crisp highs, and balanced bass.",
    specs: ["40mm drivers", "30h battery", "Foldable design", "USB-C charging"],
  },
  {
    id: "street-low",
    name: "Street Low",
    tagline: "Classic low-top sneakers with all-day comfort.",
    price: 99,
    category: "Sneakers",
    emoji: "👟",
    accent: "#76a8d8",
    image: "/products/street-low.svg",
    description: "A versatile everyday sneaker with a cushioned footbed and durable rubber outsole.",
    specs: ["Cushioned footbed", "Canvas upper", "Rubber outsole", "Unisex sizing"],
  },
  {
    id: "pocket-beacon",
    name: "Pocket Beacon",
    tagline: "A compact tracker for keys, bags, and gear.",
    price: 39,
    category: "Gadgets",
    emoji: "📍",
    accent: "#ddb85b",
    image: "/products/pocket-beacon.svg",
    description: "A small Bluetooth tracker that helps you find everyday essentials from your phone.",
    specs: ["Bluetooth range 100m", "Replaceable battery", "Find-my alert", "IP67 rated"],
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}
