import raw from "@/data/products.json";

export type Plan = {
  id: string;
  label: string;
  price: string;
  priceNum: number;
  note: string;
  sub: string;
  noted: boolean;
  checked: boolean;
};

export type FeatureGroup = {
  title: string;
  kicker: string;
  num: string;
  desc: string;
  items: { text: string; extra: boolean }[];
  cols: boolean;
  hero: boolean;
  more: string;
  icon: string;
};

export type ProductReview = {
  stars: number;
  product: string;
  text: string;
  author: string;
  date: string;
  when: string;
};

export type Product = {
  slug: string;
  title: string;
  status: string;
  heroImage: string | null;
  cardImage: string;
  videoId: string;
  hasVideo: boolean;
  plans: Plan[];
  shots: { src: string; full: string; alt: string }[];
  tech: { title: string; text: string; icon: string }[];
  features: {
    eyebrow?: string;
    headingMain?: string;
    headingSub?: string;
    groupsCount?: string;
    featuresTotal?: string;
    groups?: FeatureGroup[];
  };
  reviews?: {
    avg: string;
    total: string;
    totalText: string;
    items: ProductReview[];
    note: string;
  };
  related: string[];
  ctaTitle?: string;
  ctaText?: string;
};

export const products = raw as unknown as Record<string, Product>;

/** Display order used across the store, featured carousel and footer. */
export const productOrder = ["rob-run-external-cheat"] as const;

export type ProductSlug = (typeof productOrder)[number];

export type ProductMeta = {
  slug: ProductSlug;
  title: string;
  category: "rob-run";
  rating: string;
  reviews: string;
  from: string;
  status: "undetected" | "testing" | "maintenance" | "down";
  game: string;
};

export const productMeta: Record<ProductSlug, ProductMeta> = {
  "rob-run-external-cheat": {
    slug: "rob-run-external-cheat",
    title: "ROB RUN External",
    category: "rob-run",
    rating: "4.8",
    reviews: "343",
    from: "$4.99",
    status: "undetected",
    game: "ROB RUN",
  },
};

export const categoryLabels: Record<ProductMeta["category"], string> = {
  "rob-run": "ROB RUN Cheats",
};

export function getProduct(slug: string): Product | undefined {
  return products[slug];
}

export function getMeta(slug: string): ProductMeta | undefined {
  return productMeta[slug as ProductSlug];
}

export function statusLabel(status: ProductMeta["status"]): string {
  switch (status) {
    case "undetected":
      return "Undetected";
    case "testing":
      return "Testing";
    case "maintenance":
      return "Maintenance";
    case "down":
      return "Down";
  }
}
