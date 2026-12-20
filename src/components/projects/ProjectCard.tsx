import Link from "next/link";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";
import { Icon } from "@/components/ui/icons";
import { ProjectPreviewVideo } from "@/components/visuals/ProjectPreviewVideo";

/**
 * Carte de réalisation (grille d'accueil) : la capture est une vidéo du site
 * de démonstration qui se déroule au survol/focus, du haut jusqu'au footer.
 */
export function ProjectCard({
  project,
  className,
  priority = false,
}: {
  project: Project;
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  return (
    <article
      className={cn("project-card group relative", className)}
      data-preview-scope
      data-priority={priority ? "true" : undefined}
    >
      <Link href={`/realisations/${project.slug}`} className="block rounded-[1.6rem] outline-offset-8">
        <div className="relative aspect-[2/1] overflow-hidden rounded-[1.6rem] border border-bone/10 bg-ink-2 shadow-[0_1.5rem_4rem_rgba(4,10,20,0.28)]">
          <ProjectPreviewVideo
            project={project}
            mode="hover"
            showHint={false}
            className="absolute inset-0"
          />

          <div
            className="pointer-events-none absolute inset-0 z-[6] bg-gradient-to-t from-[#040a14]/55 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            aria-hidden="true"
          />

          <span
            className={cn(
              "absolute left-4 top-4 z-10 inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-[0.625rem] font-medium uppercase tracking-[0.1em] shadow-[0_4px_18px_rgba(0,0,0,0.18)] backdrop-blur-md",
              project.isConcept
                ? "border-white/20 bg-[#060d18]/70 text-white"
                : "border-lime/40 bg-lime text-on-accent",
            )}
          >
            {project.isConcept ? (
              <>
                <span className="size-1.5 rounded-full bg-lime" aria-hidden="true" />
                Concept
              </>
            ) : (
              "Projet"
            )}
          </span>

          <span className="absolute right-4 top-4 z-10 inline-flex h-8 min-w-8 items-center justify-center rounded-full border border-white/20 bg-[#060d18]/70 px-2 font-mono text-[0.625rem] font-medium tracking-[0.1em] text-white shadow-[0_4px_18px_rgba(0,0,0,0.18)] backdrop-blur-md">
            {project.index}
          </span>

          <span
            className="absolute bottom-4 right-4 z-10 grid size-12 place-items-center rounded-full bg-lime text-on-accent shadow-[0_10px_30px_rgba(0,0,0,0.35)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1 group-hover:bg-bone group-hover:text-ink"
            aria-hidden="true"
          >
            <Icon name="arrow-up-right" size={20} />
          </span>
        </div>

        <div className="mt-5 flex items-start justify-between gap-6">
          <div className="min-w-0">
            <p className="font-mono text-[0.6875rem] font-medium uppercase tracking-[0.13em] text-sage">
              {project.categoryLabel}
            </p>
            <h3 className="mt-2 text-[clamp(1.5rem,2.5vw,2.1rem)] font-medium leading-[1.02] tracking-[-0.045em] text-bone transition-colors duration-300 group-hover:text-accent-ink">
              {project.title}
            </h3>
            <p className="mt-2.5 max-w-md text-[0.95rem] leading-relaxed text-bone/70">
              {project.tagline}
            </p>
          </div>
          <span className="hidden shrink-0 pt-1.5 text-right font-mono text-[0.625rem] uppercase leading-relaxed tracking-[0.1em] text-sage xl:block">
            {project.isConcept ? (
              <>
                Concept
                <br />
                {project.year}
              </>
            ) : (
              project.year
            )}
          </span>
        </div>
      </Link>
    </article>
  );
}
