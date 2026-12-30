import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { ServiceAreasDirectory } from "@/components/ServiceAreas";
import { SiteShell } from "@/components/SiteShell";
import { pageSeo } from "@/lib/content";
import { buildPageMetadata, buildWebPageJsonLd } from "@/lib/seo";

const breadcrumbs = [
  { name: "About", path: "/about" },
  { name: "Where we work", path: "/service-areas" },
] as const;

export const metadata: Metadata = buildPageMetadata({
  title: pageSeo["service-areas"].title,
  description: pageSeo["service-areas"].description,
  path: "/service-areas",
});

export default function ServiceAreasPage() {
  return (
    <SiteShell mainLabel="Where we work">
      <JsonLd
        data={buildWebPageJsonLd({
          title: pageSeo["service-areas"].title,
          description: pageSeo["service-areas"].description,
          path: "/service-areas",
          breadcrumbs,
        })}
      />
      <PageHeader
        title="Where we work"
        line="Based in Kisumu. Working across Kenya."
      />
      <section className="safe-px section-y">
        <div className="mx-auto max-w-6xl">
          <ServiceAreasDirectory />
        </div>
      </section>
      <CtaBand title="Town not listed?" line="Ask us about your site." />
    </SiteShell>
  );
}
