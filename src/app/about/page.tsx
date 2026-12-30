import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { SiteShell } from "@/components/SiteShell";
import { pageSeo, siteImages } from "@/lib/content";
import { buildPageMetadata, buildWebPageJsonLd } from "@/lib/seo";

const breadcrumbs = [{ name: "About", path: "/about" }] as const;

export const metadata: Metadata = buildPageMetadata({
  title: pageSeo.about.title,
  description: pageSeo.about.description,
  path: "/about",
});

const promises = [
  {
    title: "Sized to you",
    body: "We assess first and recommend only what you need.",
  },
  {
    title: "Safe by design",
    body: "Protection, earthing and testing are part of the job.",
  },
  {
    title: "Here after handover",
    body: "Maintenance, repairs and upgrades from the same team.",
  },
] as const;

export default function AboutPage() {
  return (
    <SiteShell mainLabel="About SM Engineering Limited">
      <JsonLd
        data={buildWebPageJsonLd({
          title: pageSeo.about.title,
          description: pageSeo.about.description,
          path: "/about",
          breadcrumbs,
        })}
      />
      <PageHeader
        title="Engineers, not box sellers."
        line="SM Engineering Limited designs, installs and supports power systems from Kisumu, across Kenya."
      />

      <section className="safe-px section-y">
        <div className="mx-auto max-w-6xl">
          <div className="bg-bg-muted relative aspect-[4/3] overflow-hidden rounded-lg sm:aspect-[21/9]">
            <Image
              src={siteImages.kikuyuTeam.src}
              alt={siteImages.kikuyuTeam.alt}
              fill
              priority
              sizes="(max-width: 1152px) 100vw, 72rem"
              className="object-cover object-[center_30%]"
            />
          </div>
          <ul className="mt-14 grid gap-8 sm:grid-cols-3" role="list">
            {promises.map((promise) => (
              <li key={promise.title} className="border-accent border-t-2 pt-5">
                <h2 className="font-display text-ink text-xl font-semibold">
                  {promise.title}
                </h2>
                <p className="text-muted mt-2">{promise.body}</p>
              </li>
            ))}
          </ul>
          <p className="mt-12">
            <Link
              href="/service-areas"
              className="text-accent font-display inline-flex min-h-11 items-center text-sm font-semibold underline-offset-4 hover:underline"
            >
              See where we work →
            </Link>
          </p>
        </div>
      </section>

      <CtaBand />
    </SiteShell>
  );
}
