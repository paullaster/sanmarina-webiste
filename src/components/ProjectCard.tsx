import Image from "next/image";
import Link from "next/link";
import type { featuredProjects } from "@/lib/content";

export function ProjectCard({
  project,
}: {
  project: (typeof featuredProjects)[number];
}) {
  return (
    <Link href={`/projects/${project.id}`} className="group block">
      <div className="bg-bg-muted relative aspect-[4/3] overflow-hidden rounded-lg">
        <Image
          src={project.image.src}
          alt={project.image.alt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
      </div>
      <h3 className="font-display text-ink group-hover:text-accent mt-4 text-lg font-semibold">
        {project.title}
      </h3>
      <p className="text-muted text-sm">
        {[project.capacity ?? project.category, project.location].join(" · ")}
      </p>
    </Link>
  );
}
