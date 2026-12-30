import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { ProjectsBrowser } from "@/components/ProjectsBrowser";
import { SiteShell } from "@/components/SiteShell";
import { pageSeo } from "@/lib/content";
import { buildPageMetadata, buildWebPageJsonLd } from "@/lib/seo";

const breadcrumbs = [{ name: "Projects", path: "/projects" }] as const;

export const metadata: Metadata = buildPageMetadata({
  title: pageSeo.projects.title,
  description: pageSeo.projects.description,
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <SiteShell mainLabel="SM Engineering Limited projects">
      <JsonLd
        data={buildWebPageJsonLd({
          title: pageSeo.projects.title,
          description: pageSeo.projects.description,
          path: "/projects",
          breadcrumbs,
        })}
      />
      <PageHeader title="Our work" />
      <section className="safe-px section-y">
        <div className="mx-auto max-w-6xl">
          <ProjectsBrowser />
        </div>
      </section>
      <CtaBand title="Want the same?" line="Tell us about your site." />
    </SiteShell>
  );
}
