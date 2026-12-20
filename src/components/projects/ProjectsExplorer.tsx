"use client";

import { useMemo, useState } from "react";
import { ProjectsShowcase } from "@/components/projects/ProjectsShowcase";
import { projectFilters, projects, type ProjectFilter } from "@/data/projects";
import { cn } from "@/lib/utils";

/**
 * Portfolio filtrable : les réalisations sont présentées une à une dans
 * le flux « Volet 3D » (largeur du bloc de texte, 4 coins arrondis,
 * carte suivante révélée au scroll avec ombre portée sur la précédente).
 */
export function ProjectsExplorer() {
  const [filter, setFilter] = useState<"all" | ProjectFilter>("all");

  const counts = useMemo(() => {
    return {
      all: projects.length,
      web: projects.filter((project) => project.filter === "web").length,
      applications: projects.filter((project) => project.filter === "applications").length,
      motion: projects.filter((project) => project.filter === "motion").length,
    } as Record<"all" | ProjectFilter, number>;
  }, []);

  const filtered = useMemo(
    () => projects.filter((project) => filter === "all" || project.filter === filter),
    [filter],
  );

  return (
    <div>
      <div className="flex flex-col gap-5 border-y border-bone/10 py-5 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="group"
          aria-label="Filtrer les réalisations par type de projet"
          className="flex flex-wrap gap-2"
        >
          {projectFilters.map((item) => {
            const active = filter === item.value;
            return (
              <button
                key={item.value}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(item.value)}
                className={cn(
                  "inline-flex h-10 items-center gap-2 rounded-full border px-4 text-[0.8125rem] font-medium transition-all duration-300",
                  active
                    ? "border-lime bg-lime text-on-accent"
                    : "border-bone/15 bg-transparent text-bone/70 hover:border-bone/35 hover:text-bone",
                )}
              >
                {item.label}
                <span
                  className={cn(
                    "font-mono text-[0.625rem] tracking-[0.04em]",
                    active ? "text-on-accent/80" : "text-sage",
                  )}
                >
                  {counts[item.value]}
                </span>
              </button>
            );
          })}
        </div>

        <p aria-live="polite" className="font-mono text-[0.625rem] uppercase tracking-[0.12em] text-sage">
          {filtered.length} {filtered.length > 1 ? "projets affichés" : "projet affiché"}
        </p>
      </div>

      <ProjectsShowcase key={filter} projects={filtered} />
    </div>
  );
}
