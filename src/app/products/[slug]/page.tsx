import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductDetail from "@/components/product/ProductDetail";
import {
  getMeta,
  getProduct,
  productOrder,
  type ProductSlug,
} from "@/lib/products";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return productOrder.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Product not found" };
  const title =
    slug === "rob-run-external-cheat"
      ? "External ROB RUN Cheat With Aimbot & ESP"
      : `${product.title} – Undetected Cheats`;
  return {
    title,
    description: `${product.title} from RobRunCheats. ${product.features.headingSub || "Instant delivery, live status and 24/7 support."}`,
    openGraph: { title, images: [product.cardImage] },
  };
}

export default async function ProductPage({ params }: Params) {
  const { slug } = await params;
  const product = getProduct(slug);
  const meta = getMeta(slug);
  if (!product || !meta) notFound();

  const related = product.related
    .filter((s) => (productOrder as readonly string[]).includes(s))
    .slice(0, 3) as ProductSlug[];

  return (
    <main id="main">
      <div id="ipsLayout_mainArea">
        <ProductDetail product={product} meta={meta} related={related} />
      </div>
    </main>
  );
}
