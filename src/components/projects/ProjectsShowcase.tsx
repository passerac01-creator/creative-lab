"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef } from "react";
import {
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { Icon } from "@/components/ui/icons";
import { ProjectPreviewVideo } from "@/components/visuals/ProjectPreviewVideo";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

/**
 * Réalisations en plein flux, une carte à la fois :
 * - une seule carte occupe la largeur du bloc de texte (container de la page),
 *   avec ses 4 coins arrondis, façon carte du portfolio ;
 * - au scroll, la carte suivante monte du bas en « Volet 3D » (rotation X 8°,
 *   coins arrondis, ombre portée), la précédente reste opaque derrière et
 *   recule à 0.94 — aucun fondu ;
 * - la vidéo de chaque carte se déroule au survol / focus du lien.
 *
 * Le rythme est identique pour tous les nombres de cartes : 70 % de la
 * piste en transitions (une distance de scroll constante par carte),
 * 30 % en temps de pause sur chaque réalisation.
 */

const STEP_VH = 70;

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

const smooth = (value: number) => {
  const t = clamp(value, 0, 1);
  return t * t * (3 - 2 * t);
};

function buildTimeline(count: number) {
  const input: number[] = [];
  const output: number[] = [];
  const hold = 0.3 / count;
  const move = 0.7 / (count - 1);
  let p = 0;

  const push = (x: number, y: number) => {
    const last = input.length - 1;
    if (last >= 0 && Math.abs(x - input[last]) < 1e-9) {
      output[last] = y;
    } else {
      input.push(x);
      output.push(y);
    }
  };

  for (let i = 0; i < count; i += 1) {
    push(p, i);
    p += hold;
    push(p, i);
    if (i < count - 1) {
      p += move;
      push(p, i + 1);
    }
  }
  input[input.length - 1] = 1;
  output[output.length - 1] = count - 1;
  return { input, output };
}

type FlowCardProps = {
  project: Project;
  index: number;
  total: number;
  progress?: MotionValue<number>;
  reduce: boolean;
  active: boolean;
  staticMode?: boolean;
};

function FlowCard({
  project,
  index,
  total,
  progress,
  reduce,
  active,
  staticMode = false,
}: FlowCardProps) {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (staticMode || !progress) return;
    const root = rootRef.current;
    if (!root) return;

    const setCurrent = (rawPosition: number) => {
      const current = Math.round(clamp(rawPosition, 0, total - 1));
      const isCurrent = current === index;
      root.setAttribute("aria-hidden", isCurrent ? "false" : "true");
      root.style.pointerEvents = isCurrent ? "auto" : "none";
      root.toggleAttribute("inert", !isCurrent);
    };

    // Même hors champ, la première carte reste la seule interactive.
    setCurrent(progress.get());
    if (!active) return;

    const apply = (rawPosition: number) => {
      const position = clamp(rawPosition, 0, total - 1);
      const isFirst = index === 0;
      const isLast = index === total - 1;
      const enterRaw = isFirst
        ? 1
        : clamp(position - (index - 1), 0, 1);
      const exitRaw = isLast ? 0 : clamp(position - index, 0, 1);
      const enter = isFirst ? 1 : smooth(enterRaw);
      const exit = isLast ? 0 : smooth(exitRaw);

      if (reduce) {
        // Mouvement réduit : fondu simple, aucun déplacement ni volet 3D.
        root.style.opacity = (enter * (1 - exit)).toFixed(3);
        root.style.transform = "none";
        root.style.borderRadius = "0px";
      } else {
        const ty = isFirst ? 0 : (1 - enter) * 104;
        const rotateX = isFirst ? 0 : (1 - enter) * 8;
        const scale =
          (isFirst ? 1 : 0.985 + enter * 0.015) - exit * 0.06;
        const radius =
          (isFirst ? 0 : (1 - enter) * 30) + (isLast ? 0 : exit * 28);

        // Aucun fondu : toutes les cartes restent à opacité 1.
        root.style.opacity = "1";
        root.style.transform = `translate3d(0, ${ty.toFixed(3)}%, 0) scale(${scale.toFixed(4)}) rotateX(${rotateX.toFixed(3)}deg)`;
        root.style.borderRadius =
          radius > 0.1 ? `${radius.toFixed(1)}px` : "0px";
      }

      setCurrent(position);
    };

    apply(progress.get());
    const unsubscribe = progress.on("change", apply);
    return () => unsubscribe();
  }, [progress, index, total, reduce, active, staticMode]);

  const initialTransform =
    !staticMode && index > 0
      ? "translate3d(0, 104%, 0) scale(0.985) rotateX(8deg)"
      : "none";

  return (
    <article
      ref={rootRef}
      className={cn("project-card r3d-card", staticMode && "r3d-card--static")}
      data-preview-scope
      data-slug={project.slug}
      aria-hidden={staticMode || index === 0 ? "false" : "true"}
      style={{
        zIndex: index + 1,
        opacity: 1,
        pointerEvents: staticMode || index === 0 ? "auto" : "none",
        transform: initialTransform,
        borderRadius: !staticMode && index > 0 ? "30px" : "0px",
      }}
    >
      <Link
        href={`/realisations/${project.slug}`}
        className="r3d-card__link"
      >
        <div className="r3d-card__media">
          <ProjectPreviewVideo
            project={project}
            mode="hover"
            showHint={false}
            className="r3d-card__screen"
          />

          <span
            className={cn(
              "r3d-badge r3d-badge--concept",
              !project.isConcept && "r3d-badge--projet",
            )}
          >
            {project.isConcept ? (
              <>
                <span className="r3d-badge__dot" aria-hidden="true" />
                Concept
              </>
            ) : (
              "Projet"
            )}
          </span>

          <span className="r3d-badge r3d-badge--index">
            {project.index}
          </span>

          <span className="r3d-card__arrow" aria-hidden="true">
            <Icon name="arrow-up-right" size={20} />
          </span>
        </div>

        <div className="r3d-card__body">
          <div className="r3d-card__body-main">
            <p className="r3d-card__cat">{project.categoryLabel}</p>
            <h3 className="r3d-card__title">{project.title}</h3>
            <p className="r3d-card__tagline">{project.tagline}</p>
          </div>
          <span className="r3d-card__side">
            <span>{project.isConcept ? "Concept" : "Projet"}</span>
            <span>{project.year}</span>
          </span>
        </div>
      </Link>
    </article>
  );
}

function ProjectsSequence({
  projects,
  className,
}: {
  projects: Project[];
  className?: string;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const stepRef = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion() ?? false;
  const count = projects.length;

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });
  const timeline = useMemo(() => buildTimeline(count), [count]);
  const position = useTransform(
    scrollYProgress,
    timeline.input,
    timeline.output,
  );
  const near = useInView(trackRef, { margin: "60% 0px 60% 0px" });

  useEffect(() => {
    const update = (rawPosition: number) => {
      if (!stepRef.current) return;
      const current = Math.round(clamp(rawPosition, 0, count - 1));
      stepRef.current.textContent = `${String(current + 1).padStart(2, "0")} / ${String(count).padStart(2, "0")}`;
    };
    update(position.get());
    const unsubscribe = position.on("change", update);
    return () => unsubscribe();
  }, [position, count]);

  return (
    <div className={cn("r3d-flow", className)}>
      <div
        ref={trackRef}
        className="r3d-track"
        style={{ height: `calc(100svh + ${(count - 1) * STEP_VH}svh)` }}
      >
        <div className="r3d-pin">
          <div className="r3d-pin__inner">
            <div className="r3d-bar">
              <span className="r3d-bar__hint">
                <span className="r3d-bar__dot" aria-hidden="true" />
                Survolez la carte pour explorer le site
              </span>
              <span className="r3d-bar__meta" aria-hidden="true">
                <span ref={stepRef} className="r3d-bar__step">
                  01 / {String(count).padStart(2, "0")}
                </span>
                <span className="r3d-bar__scroll">
                  Défilez pour enchaîner <span aria-hidden="true">↓</span>
                </span>
              </span>
            </div>

            <div
              className={cn("r3d-stage", near && "is-near")}
              role="group"
              aria-roledescription="carrousel vertical"
              aria-label={`Réalisations : ${projects.map((project) => project.title).join(", ")}. Faites défiler pour passer d'une réalisation à la suivante.`}
            >
              {projects.map((project, index) => (
                <FlowCard
                  key={project.slug}
                  project={project}
                  index={index}
                  total={count}
                  progress={position}
                  reduce={reduce}
                  active={near}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProjectsShowcase({
  projects,
  className,
}: {
  projects: Project[];
  className?: string;
}) {
  const zero = useMotionValue(0);

  if (projects.length === 0) return null;

  if (projects.length === 1) {
    return (
      <div className={cn("r3d-flow r3d-flow--single", className)}>
        <div className="r3d-bar">
          <span className="r3d-bar__hint">
            <span className="r3d-bar__dot" aria-hidden="true" />
            Survolez la carte pour explorer le site
          </span>
        </div>
        <div
          className="r3d-stage r3d-stage--static"
          role="group"
          aria-label={`Réalisation : ${projects[0].title}`}
        >
          <FlowCard
            project={projects[0]}
            index={0}
            total={1}
            progress={zero}
            reduce={false}
            active={false}
            staticMode
          />
        </div>
      </div>
    );
  }

  return <ProjectsSequence projects={projects} className={className} />;
}
