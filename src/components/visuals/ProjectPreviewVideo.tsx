"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

type ProjectPreviewVideoProps = {
  project: Project;
  /**
   * hover : la vidéo démarre au survol (ou au focus clavier) du bloc portant
   *         [data-preview-scope] et se remet au début à la sortie.
   * auto  : lecture en boucle muette tant que la vidéo est visible (fiche projet).
   */
  mode?: "hover" | "auto";
  className?: string;
  showHint?: boolean;
  hint?: string;
};

/**
 * Capture vidéo d'un site de démonstration : défilement du haut jusqu'au footer.
 * Le poster (image du haut de page) reste affiché avant lecture et en mouvement réduit.
 */
export function ProjectPreviewVideo({
  project,
  mode = "hover",
  className,
  showHint = true,
  hint,
}: ProjectPreviewVideoProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const reduce = useReducedMotion();
  const inView = useInView(rootRef, { amount: 0.3, margin: "0px 0px -12% 0px" });

  const videoSrc = project.previewVideo;
  const poster = project.previewPoster ?? project.coverImage;

  // Lecture / pause automatique en mode « auto » (fiche projet).
  useEffect(() => {
    if (mode !== "auto") return;
    const video = videoRef.current;
    if (!video) return;
    if (reduce || !inView) {
      video.pause();
      return;
    }
    const play = video.play();
    if (play) play.catch(() => {});
  }, [inView, mode, reduce]);

  // Mode survol / focus : écoute sur le bloc parent [data-preview-scope] pour
  // que le survol de la carte ou le focus de son lien déclenche la lecture.
  useEffect(() => {
    if (mode !== "hover") return;
    const root = rootRef.current;
    const video = videoRef.current;
    if (!root || !video) return;
    const scope: HTMLElement =
      root.closest<HTMLElement>("[data-preview-scope]") ?? root;

    const start = (event?: Event) => {
      if (reduce) return;
      if (event && event.type === "pointerenter") {
        const pointer = event as PointerEvent;
        if (pointer.pointerType && pointer.pointerType !== "mouse") return;
      }
      try {
        video.currentTime = 0;
      } catch {
        /* ignoré */
      }
      const play = video.play();
      if (play) play.catch(() => {});
    };

    const stop = () => {
      video.pause();
      try {
        video.currentTime = 0;
      } catch {
        /* ignoré */
      }
    };

    const onFocusIn = () => start();
    const onFocusOut = (event: FocusEvent) => {
      const next = event.relatedTarget as Node | null;
      if (next && scope.contains(next)) return;
      stop();
    };

    scope.addEventListener("pointerenter", start);
    scope.addEventListener("pointerleave", stop);
    scope.addEventListener("focusin", onFocusIn);
    scope.addEventListener("focusout", onFocusOut);
    return () => {
      scope.removeEventListener("pointerenter", start);
      scope.removeEventListener("pointerleave", stop);
      scope.removeEventListener("focusin", onFocusIn);
      scope.removeEventListener("focusout", onFocusOut);
      video.pause();
    };
  }, [mode, reduce]);

  if (!videoSrc || !poster) return null;

  return (
    <div
      ref={rootRef}
      className={cn(
        "preview-video",
        `preview-video--${mode}`,
        playing && "is-playing",
        className,
      )}
      role="img"
      aria-label={
        project.previewPosterAlt ??
        `Aperçu vidéo du site ${project.title} — ${project.categoryLabel}, défilement jusqu'au pied de page`
      }
    >
      <video
        ref={videoRef}
        className="preview-video__el"
        poster={poster}
        muted
        playsInline
        loop={mode === "auto"}
        preload="metadata"
        tabIndex={-1}
        aria-hidden="true"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
      >
        <source src={videoSrc} type="video/mp4" />
      </video>

      {showHint ? (
        <span className="preview-video__hint" aria-hidden="true">
          <span className="preview-video__hint-dot" />
          <span className="preview-video__hint-hover">
            {hint ?? (playing ? "Défilement du site…" : "Survolez pour explorer")}
          </span>
          <span className="preview-video__hint-touch">{hint ?? "Aperçu vidéo du site"}</span>
        </span>
      ) : null}
    </div>
  );
}
