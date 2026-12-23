import Link from "next/link";
import { LOGO_MARK, LOGO_WORDMARK } from "@/components/ui/logo-geometry";
import { cn } from "@/lib/utils";

/** Symbole : le C et son point, en blanc dans un carré bleu. */
export function LogoMark({ className, size = "1em" }: { className?: string; size?: number | string }) {
  const { c, stroke, dot, radius, zoom } = LOGO_MARK;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      className={cn("logo-mark shrink-0", className)}
    >
      <rect width="100" height="100" rx={radius} fill="var(--color-lime)" />
      <g transform={`translate(50 50) scale(${zoom}) translate(-50 -50)`}>
        <path d={c} stroke="#fff" strokeWidth={stroke} strokeLinecap="round" />
        <circle className="logo-mark__dot" cx={dot.cx} cy={dot.cy} r={dot.r} fill="#fff" />
      </g>
    </svg>
  );
}

/** Écriture « creative lab ». Couleurs : --logo-ink, --logo-soft et --logo-dot. */
export function LogoWordmark({ className }: { className?: string }) {
  const { viewBox, creative, lab, dot, stroke } = LOGO_WORDMARK;
  const letters = (list: typeof creative | typeof lab) =>
    list.map((letter) => <path key={letter.x} d={letter.d} transform={`translate(${letter.x} 0)`} />);
  return (
    <svg
      viewBox={viewBox}
      fill="none"
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <g stroke="var(--logo-ink, currentColor)">{letters(creative)}</g>
      <circle cx={dot.cx} cy={dot.cy} r={dot.r} fill="var(--logo-dot, var(--color-accent-ink))" />
      <g stroke="var(--logo-soft)">{letters(lab)}</g>
    </svg>
  );
}

/** Logo en ligne. Sa taille suit la taille de texte de `sizeClassName` (1em = hauteur de l'icône). */
export function Logo({
  className,
  sizeClassName = "text-[2.2rem]",
  href = "/",
}: {
  className?: string;
  sizeClassName?: string;
  href?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center gap-[0.3em] rounded-sm leading-none text-bone focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime",
        sizeClassName,
        className,
      )}
    >
      <LogoMark />
      <LogoWordmark className="h-[0.68em] w-auto" />
      <span className="sr-only">
        <span>Creative Lab</span> <span>— Accueil</span>
      </span>
    </Link>
  );
}
