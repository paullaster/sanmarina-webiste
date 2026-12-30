import type { Metadata } from "next";
import Image from "next/image";
import { Button } from "@/components/Button";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { SiteShell } from "@/components/SiteShell";
import { pageSeo, services } from "@/lib/content";
import {
  buildPageMetadata,
  buildServiceJsonLd,
  buildWebPageJsonLd,
} from "@/lib/seo";

const breadcrumbs = [{ name: "Services", path: "/services" }] as const;

export const metadata: Metadata = buildPageMetadata({
  title: pageSeo.services.title,
  description: pageSeo.services.description,
  path: "/services",
});

export default function ServicesPage() {
  return (
    <SiteShell mainLabel="Services">
      <JsonLd
        data={buildWebPageJsonLd({
          title: pageSeo.services.title,
          description: pageSeo.services.description,
          path: "/services",
          breadcrumbs,
          extra: services.map((service) =>
            buildServiceJsonLd({
              name: service.title,
              description: `${service.promise} ${service.points.join(", ")}.`,
              path: `/services#${service.id}`,
            }),
          ),
        })}
      />
      <PageHeader title="Services" line="Three things, done properly." />

      {services.map((service) => (
        <section
          key={service.id}
          id={service.id}
          aria-labelledby={`${service.id}-heading`}
          className="safe-px section-y border-border group scroll-mt-20 border-b even:bg-white"
        >
          <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="bg-bg-muted relative aspect-[4/3] overflow-hidden rounded-lg lg:group-even:order-2">
              <Image
                src={service.image.src}
                alt={service.image.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className={`object-cover ${service.id === "care" ? "object-top" : ""}`}
              />
            </div>
            <div>
              <h2 id={`${service.id}-heading`} className="h-section text-ink">
                {service.title}
              </h2>
              <p className="lede mt-3">{service.promise}</p>
              <ul
                className="divide-border border-border mt-6 divide-y border-y"
                role="list"
              >
                {service.points.map((point) => (
                  <li key={point} className="text-ink py-3">
                    {point}
                  </li>
                ))}
              </ul>
              <Button
                href={`/contact?service=${service.id}`}
                className="mt-8 w-full sm:w-auto"
              >
                Get a quote
              </Button>
            </div>
          </div>
        </section>
      ))}

      <CtaBand
        title="Not sure what you need?"
        line="Tell us the problem. We'll tell you the fix."
      />
    </SiteShell>
  );
}
