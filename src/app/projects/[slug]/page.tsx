import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { featuredProjects, getProjectBySlug } from "@/lib/content";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { SiteShell } from "@/components/SiteShell";
import { buildPageMetadata, buildWebPageJsonLd } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return featuredProjects.map((project) => ({ slug: project.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return buildPageMetadata({
    title: `${project.title} | SM Engineering Limited Projects`,
    description: project.summary,
    path: `/projects/${project.id}`,
    image: { url: project.image.src, alt: project.image.alt },
  });
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();
  const breadcrumbs = [
    { name: "Projects", path: "/projects" },
    { name: project.title, path: `/projects/${project.id}` },
  ];

  return (
    <SiteShell mainLabel={`${project.title} project case study`}>
      <JsonLd
        data={buildWebPageJsonLd({
          title: `${project.title} | SM Engineering Limited Projects`,
          description: project.summary,
          path: `/projects/${project.id}`,
          breadcrumbs,
        })}
      />
      <Breadcrumbs items={breadcrumbs} />
      <article>
        <header className="safe-px bg-white">
          <div className="mx-auto max-w-6xl py-10 sm:py-14">
            <h1 className="h-display text-ink">{project.title}</h1>
            <p className="lede mt-4">{project.summary}</p>
            <dl className="border-border mt-8 flex flex-wrap gap-x-12 gap-y-4 border-t pt-6">
              {[
                ["Capacity", project.capacity],
                ["Location", project.location],
                ["Type", project.category],
              ].map(([label, value]) =>
                value ? (
                  <div key={label}>
                    <dt className="text-muted text-sm">{label}</dt>
                    <dd className="font-display text-ink font-semibold">
                      {value}
                    </dd>
                  </div>
                ) : null,
              )}
            </dl>
          </div>
        </header>

        <div className="safe-px py-10">
          <div className="mx-auto max-w-6xl">
            <div className="bg-bg-muted relative aspect-[4/3] overflow-hidden rounded-lg sm:aspect-[16/9]">
              <Image
                src={project.image.src}
                alt={project.image.alt}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1152px) 100vw, 72rem"
              />
            </div>
            {project.gallery.length > 0 ? (
              <ul
                className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
                aria-label="Project photos"
              >
                {project.gallery.map((image) => (
                  <li
                    key={image.src}
                    className="relative aspect-[4/3] overflow-hidden rounded-lg"
                  >
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 50vw, 33vw"
                    />
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </div>
      </article>
      <CtaBand title="Want the same?" line="Tell us about your site." />
    </SiteShell>
  );
}
