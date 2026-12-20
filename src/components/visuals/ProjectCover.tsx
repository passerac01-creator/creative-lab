import Image from "next/image";
import type { JSX } from "react";
import type { Project, ProjectVisual } from "@/data/projects";
import { cn } from "@/lib/utils";
import {
  CorporateMockup,
  DashboardMockup,
  ManagementMockup,
  MotionMockup,
  RealEstateMockup,
  StorefrontMockup,
} from "./Mockups";

const visualComponents: Record<ProjectVisual, (props: { className?: string }) => JSX.Element> = {
  ecommerce: StorefrontMockup,
  corporate: CorporateMockup,
  realestate: RealEstateMockup,
  saas: DashboardMockup,
  management: ManagementMockup,
  motion: MotionMockup,
  // Visuels de secours pour les concepts illustrés par des images générées.
  hospitality: StorefrontMockup,
  artisan: StorefrontMockup,
  agriculture: ManagementMockup,
};

type ProjectCoverProps = {
  project: Project;
  className?: string;
  sizes?: string;
  priority?: boolean;
  /** Affiche une portion recadrée du visuel (pour la fiche projet). */
  crop?: "none" | "left" | "right" | "center";
};

export function ProjectCover({
  project,
  className,
  sizes = "(max-width: 768px) 100vw, 50vw",
  priority = false,
  crop = "none",
}: ProjectCoverProps) {
  const Visual = visualComponents[project.visual];
  const imageSrc = project.previewPoster ?? project.coverImage;
  const hasImage = Boolean(imageSrc);
  const imageAlt =
    (project.previewPoster ? project.previewPosterAlt : undefined) ??
    project.coverAlt ??
    `Aperçu du concept ${project.title} — ${project.categoryLabel}, création de démonstration Creative Lab`;

  return (
    <div
      className={cn(
        "project-artboard relative isolate overflow-hidden",
        `project-artboard--${project.visual}`,
        crop !== "none" && `project-artboard--crop-${crop}`,
        className,
      )}
      role="img"
      aria-label={imageAlt}
    >
      {hasImage && imageSrc ? (
        <Image
          src={imageSrc}
          alt=""
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
        />
      ) : (
        <div className="project-artboard-art" aria-hidden="true">
          <Visual className="is-fill" />
        </div>
      )}
    </div>
  );
}

/** Aperçu « zoom » d'une réalisation pour la galerie de la fiche projet. */
export function ProjectZoom({
  project,
  focus = "center",
  className,
}: {
  project: Project;
  focus?: "left" | "right" | "center";
  className?: string;
}) {
  return (
    <div className={cn("project-zoom relative overflow-hidden", className)}>
      <div className="project-zoom-inner">
        <ProjectCover project={project} className="h-full w-full" crop={focus} />
      </div>
    </div>
  );
}
