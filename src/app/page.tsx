import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { FaqList } from "@/components/FaqList";
import { Hero } from "@/components/Hero";
import { JsonLd } from "@/components/JsonLd";
import { ProjectCard } from "@/components/ProjectCard";
import { SiteShell } from "@/components/SiteShell";
import {
  featuredProjects,
  pageSeo,
  proofPoints,
  services,
  steps,
  technologyPartners,
} from "@/lib/content";
import { faqItems } from "@/lib/faq";
import { buildHomeJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: pageSeo.home.title,
  description: pageSeo.home.description,
  path: "/",
});

const homeProjectIds: readonly string[] = [
  "kitengela-project",
  "western-fresh-industries",
  "kikuyu-project",
];
const brandIds: readonly string[] = [
  "jinko",
  "longi",
  "deye",
  "solis",
  "huawei",
  "dyness",
];

const topQuestions: readonly string[] = [
  "How much does solar cost?",
  "What size system do I need?",
  "How big should my battery be?",
  "Where do you work?",
];

const moreLink =
  "text-accent font-display inline-flex min-h-11 items-center text-sm font-semibold underline-offset-4 hover:underline";

export default function Home() {
  const projects = featuredProjects.filter((project) =>
    homeProjectIds.includes(project.id),
  );
  const brands = technologyPartners.filter((brand) =>
    brandIds.includes(brand.id),
  );

  return (
    <SiteShell>
      <JsonLd data={buildHomeJsonLd()} />
      <Hero />

      <section
        aria-label="Proof"
        className="safe-px border-border border-b bg-white"
      >
        <dl className="divide-border mx-auto grid max-w-6xl divide-y sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {proofPoints.map((point) => (
            <div
              key={point.value}
              className="flex flex-col-reverse py-7 sm:px-8 sm:first:pl-0"
            >
              <dt className="text-muted text-sm">{point.label}</dt>
              <dd className="font-display text-accent text-3xl font-bold tracking-tight">
                {point.value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="safe-px section-y" aria-labelledby="services-heading">
        <div className="mx-auto max-w-6xl">
          <h2 id="services-heading" className="h-section text-ink">
            What do you need?
          </h2>
          <ul className="mt-10 grid gap-5 md:grid-cols-3" role="list">
            {services.map((service) => (
              <li key={service.id}>
                <Link
                  href={`/services#${service.id}`}
                  className="group relative isolate flex aspect-[4/3] items-end overflow-hidden rounded-lg p-6 text-white md:aspect-[3/4]"
                >
                  <Image
                    src={service.image.src}
                    alt=""
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="-z-20 object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgba(0,26,16,0.94)_0%,rgba(0,26,16,0.6)_38%,transparent_70%)]"
                  />
                  <span>
                    <span className="font-display block text-2xl font-bold">
                      {service.title}
                    </span>
                    <span className="mt-1 block text-white/85">
                      {service.promise}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        className="safe-px section-y border-border border-t bg-white"
        aria-labelledby="faq-heading"
      >
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <div>
            <h2 id="faq-heading" className="h-section text-ink">
              Common questions
            </h2>
            <Link href="/faqs" className={`${moreLink} mt-3`}>
              All FAQs →
            </Link>
          </div>
          <FaqList
            items={faqItems.filter((item) =>
              topQuestions.includes(item.question),
            )}
          />
        </div>
      </section>

      <section
        className="safe-px section-y border-border border-y"
        aria-labelledby="projects-heading"
      >
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 id="projects-heading" className="h-section text-ink">
              Recent work
            </h2>
            <Link href="/projects" className={moreLink}>
              All projects →
            </Link>
          </div>
          <ul
            className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
            role="list"
          >
            {projects.map((project) => (
              <li key={project.id}>
                <ProjectCard project={project} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="safe-px section-y" aria-labelledby="steps-heading">
        <div className="mx-auto max-w-6xl">
          <h2 id="steps-heading" className="h-section text-ink">
            How it works
          </h2>
          <ol className="mt-10 grid gap-8 sm:grid-cols-3">
            {steps.map((step, index) => (
              <li key={step.title} className="border-accent border-t-2 pt-5">
                <h3 className="font-display text-ink text-xl font-semibold">
                  <span className="text-muted mr-3">{index + 1}</span>
                  {step.title}
                </h3>
                <p className="text-muted mt-2">{step.body}</p>
              </li>
            ))}
          </ol>

          <ul
            className="border-border mt-16 flex flex-wrap items-center justify-center gap-x-12 gap-y-6 border-t pt-10"
            role="list"
            aria-label="Equipment brands we install"
          >
            {brands.map((brand) => (
              <li key={brand.id}>
                <Image
                  src={brand.logo}
                  alt={brand.fullName}
                  width={140}
                  height={36}
                  className="h-7 w-auto object-contain mix-blend-multiply grayscale"
                />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </SiteShell>
  );
}
