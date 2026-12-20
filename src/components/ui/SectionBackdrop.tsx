import Image from "next/image";
import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

type SectionBackdropProps = {
  src: string;
  /** Position de recadrage de la photo (object-position). */
  position?: string;
  /** Voile papier (sections claires) au lieu du voile encre. */
  tone?: "ink" | "paper";
  /** Opacité de la photo en thème sombre (0–1). */
  dark?: number;
  /** Opacité de la photo en thème clair (0–1). */
  light?: number;
  className?: string;
};

/**
 * Photographie réaliste générée, en fond de section : opacité faible + voile
 * dégradé pour que les textes gardent un contraste élevé dans les deux thèmes.
 * Le parent doit être `relative isolate overflow-hidden`.
 */
export function SectionBackdrop({
  src,
  position = "center",
  tone = "ink",
  dark = 0.16,
  light = 0.11,
  className,
}: SectionBackdropProps) {
  return (
    <div
      className={cn(
        "section-backdrop",
        tone === "paper" && "section-backdrop--paper",
        className,
      )}
      style={{ "--bd-dark": dark, "--bd-light": light } as CSSProperties}
      aria-hidden="true"
    >
      <Image
        src={src}
        alt=""
        fill
        sizes="100vw"
        className="section-backdrop__img"
        style={{ objectPosition: position }}
      />
      <div className="section-backdrop__veil" />
    </div>
  );
}
