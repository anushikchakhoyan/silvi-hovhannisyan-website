import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export default function ProjectCard({
  project,
  index,
}: ProjectCardProps) {
  return (
    <article className="group">
      <Link href={`/projects/${project.slug}`}>
        <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-surface">
          <Image
            src={project.image}
            alt={`${project.title} project preview`}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </div>

        <div className="mt-6 flex justify-between gap-4">
          <div>
            <p className="font-mono text-xs text-muted">
              0{index + 1} / {project.category}
            </p>

            <h3 className="mt-3 text-2xl font-semibold">
              {project.title}
            </h3>

            <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
              {project.description}
            </p>
          </div>

          <span aria-hidden="true">↗</span>
        </div>
      </Link>
    </article>
  );
}