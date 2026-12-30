import type { Metadata } from "next";
import { ProductCatalog } from "@/components/ProductCatalog";
import { SiteShell } from "@/components/SiteShell";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Our Shop | Solar Products Kenya | SM Engineering Limited",
  description:
    "Browse solar panels, inverters, batteries and electrical products available from SM Engineering Limited in Kenya.",
  path: "/shop",
});

export default function ShopPage() {
  return (
    <SiteShell mainLabel="Shop">
      <section aria-labelledby="shop-title" className="safe-px py-4 sm:py-6">
        <div className="mx-auto max-w-[90rem]">
          <ProductCatalog />
        </div>
      </section>
    </SiteShell>
  );
}
