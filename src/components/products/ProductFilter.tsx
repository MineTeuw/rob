"use client";

import { useMemo, useState } from "react";
import { ComingSoonCard, ProductCard } from "@/components/ProductCard";
import { productMeta, productOrder, type ProductSlug } from "@/lib/products";

type FilterKey = "all" | "rob-run";

const filters: { key: FilterKey; label: string; match: (slug: ProductSlug) => boolean }[] = [
  { key: "all", label: "All products", match: () => true },
  { key: "rob-run", label: "ROB RUN Cheats", match: (s) => productMeta[s].category === "rob-run" },
];

/** Product catalogue grid with game filter pills. */
export default function ProductFilter() {
  const [active, setActive] = useState<FilterKey>("all");

  const counts = useMemo(() => {
    const map: Record<string, number> = {};
    filters.forEach((f) => {
      map[f.key] = productOrder.filter((s) => f.match(s as ProductSlug)).length;
    });
    return map;
  }, []);

  const visible = productOrder.filter((slug) => {
    const f = filters.find((x) => x.key === active) ?? filters[0];
    return f.match(slug as ProductSlug);
  });

  return (
    <>
      <div className="theme-product-filter" role="tablist" aria-label="Filter products by game">
        {filters.map((f) => (
          <button
            key={f.key}
            type="button"
            role="tab"
            aria-selected={active === f.key}
            className={`theme-product-filter-btn${active === f.key ? " is-active" : ""}`}
            onClick={() => setActive(f.key)}
          >
            <span>{f.label}</span>
            <b>{counts[f.key]}</b>
          </button>
        ))}
      </div>

      <div className="theme-store-cards">
        {visible.map((slug, i) => (
          <ProductCard key={slug} slug={slug as ProductSlug} index={productOrder.indexOf(slug)} priority={i < 3} />
        ))}
        {active === "all" && <ComingSoonCard />}
      </div>
    </>
  );
}
