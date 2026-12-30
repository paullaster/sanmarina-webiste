import Link from "next/link";
import { BrandLogo } from "@/components/BrandLogo";
import { company, navLinks, socialLinks } from "@/lib/content";
import { siteConfig } from "@/lib/seo";

const linkClass =
  "text-muted hover:text-accent inline-flex min-h-9 items-center text-sm underline-offset-4 hover:underline";

export function SiteFooter() {
  const year = new Date().getFullYear();
  const external = [
    ...socialLinks,
    { label: "WhatsApp", href: `https://wa.me/${siteConfig.whatsapp}` },
  ];

  return (
    <footer className="safe-px border-border border-t bg-white pt-12 pb-24">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Link
              href="/"
              className="inline-flex"
              aria-label={`${company.publicName} — home`}
            >
              <BrandLogo size="footer" />
            </Link>
            <p className="font-display text-accent mt-3 text-sm font-semibold">
              {company.tagline}
            </p>
          </div>
          <nav aria-label="Footer">
            <ul className="flex flex-col items-start" role="list">
              {[
                ...navLinks,
                { href: "/faqs", label: "FAQs" },
                { href: "/contact", label: "Contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <address className="flex flex-col items-start not-italic">
            <a href={`tel:${siteConfig.phone}`} className={linkClass}>
              {siteConfig.phoneDisplay}
            </a>
            <a href={`mailto:${siteConfig.email}`} className={linkClass}>
              {siteConfig.email}
            </a>
            <p className="text-muted mt-1 text-sm">
              Mega City Mall, Shop FGB-034, Kisumu
            </p>
            <ul className="mt-2 flex gap-4" role="list">
              {external.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className={linkClass}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </address>
        </div>
        <p className="text-muted border-border mt-10 border-t pt-4 text-xs">
          © {year} {company.name}
        </p>
      </div>
    </footer>
  );
}
