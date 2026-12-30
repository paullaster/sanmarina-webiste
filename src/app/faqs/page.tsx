import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { SiteShell } from "@/components/SiteShell";
import { pageSeo } from "@/lib/content";
import { faqGroups, faqItems } from "@/lib/faq";
import { buildPageMetadata, buildWebPageJsonLd } from "@/lib/seo";

const breadcrumbs = [{ name: "FAQs", path: "/faqs" }] as const;

export const metadata: Metadata = buildPageMetadata({
  title: pageSeo.faqs.title,
  description: pageSeo.faqs.description,
  path: "/faqs",
});

export default function FaqsPage() {
  return (
    <SiteShell mainLabel="Frequently asked questions">
      <JsonLd
        data={buildWebPageJsonLd({
          title: pageSeo.faqs.title,
          description: pageSeo.faqs.description,
          path: "/faqs",
          breadcrumbs,
          extra: [
            {
              "@type": "FAQPage",
              mainEntity: faqItems.map((item) => ({
                "@type": "Question",
                name: item.question,
                acceptedAnswer: { "@type": "Answer", text: item.answer },
              })),
            },
          ],
        })}
      />
      <PageHeader title="Quick answers" />

      <div className="safe-px section-y">
        <div className="mx-auto max-w-3xl space-y-14">
          <nav aria-label="Question topics">
            <ul className="flex flex-wrap gap-2" role="list">
              {faqGroups.map((group) => (
                <li key={group.id}>
                  <a
                    href={`#${group.id}`}
                    className="border-border-strong text-ink hover:border-accent hover:text-accent inline-flex min-h-11 items-center rounded-full border px-4 text-sm"
                  >
                    {group.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {faqGroups.map((group) => (
            <section
              key={group.id}
              id={group.id}
              aria-labelledby={`${group.id}-heading`}
              className="scroll-mt-28"
            >
              <h2
                id={`${group.id}-heading`}
                className="font-display text-ink text-xl font-bold"
              >
                {group.title}
              </h2>
              <div className="divide-border border-border mt-4 divide-y border-y">
                {group.items.map((item) => (
                  <details key={item.question} className="group">
                    <summary className="text-ink flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 font-semibold [&::-webkit-details-marker]:hidden">
                      {item.question}
                      <span
                        aria-hidden="true"
                        className="text-accent text-xl transition group-open:rotate-45"
                      >
                        +
                      </span>
                    </summary>
                    <p className="text-muted pb-5">{item.answer}</p>
                  </details>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>

      <CtaBand title="Still have a question?" line="Ask an engineer." />
    </SiteShell>
  );
}
