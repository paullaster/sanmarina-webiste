import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { SiteShell } from "@/components/SiteShell";
import { pageSeo } from "@/lib/content";
import { buildPageMetadata, buildWebPageJsonLd, siteConfig } from "@/lib/seo";

const breadcrumbs = [{ name: "Contact", path: "/contact" }] as const;

export const metadata: Metadata = buildPageMetadata({
  title: pageSeo.contact.title,
  description: pageSeo.contact.description,
  path: "/contact",
});

const mapsQuery = encodeURIComponent(
  `${siteConfig.address.streetAddress}, ${siteConfig.address.addressLocality}, Kenya`,
);

const channels = [
  {
    label: "WhatsApp",
    value: siteConfig.phoneDisplay,
    href: `https://wa.me/${siteConfig.whatsapp}`,
  },
  {
    label: "Call",
    value: siteConfig.phoneDisplay,
    href: `tel:${siteConfig.phone}`,
  },
  {
    label: "Email",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
  },
  {
    label: "Visit",
    value: "Mega City Mall, Shop FGB-034, Kisumu",
    href: `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`,
  },
];

export default function ContactPage() {
  return (
    <SiteShell mainLabel="Contact SM Engineering Limited">
      <JsonLd
        data={buildWebPageJsonLd({
          title: pageSeo.contact.title,
          description: pageSeo.contact.description,
          path: "/contact",
          breadcrumbs,
        })}
      />
      <PageHeader title="Get a quote" line="Four details. That's enough." />
      <section className="safe-px section-y">
        <div className="mx-auto grid max-w-6xl items-start gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <div className="brand-card p-5 sm:p-8">
            <ContactForm />
          </div>
          <ul className="divide-border border-border divide-y border-y">
            {channels.map((channel) => (
              <li key={channel.label}>
                <a
                  href={channel.href}
                  className="group block py-5"
                  rel="noopener noreferrer"
                >
                  <span className="text-muted block text-sm">
                    {channel.label}
                  </span>
                  <span className="font-display text-ink group-hover:text-accent block font-semibold break-words">
                    {channel.value}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </SiteShell>
  );
}
