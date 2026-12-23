import Link from "next/link";
import { LOGO_MARK, LOGO_WORDMARK } from "@/components/ui/logo-geometry";
import { cn } from "@/lib/utils";

/** Symbole : le C et son point, en blanc dans un carré bleu. */
export function LogoMark({ className, size = "1em" }: { className?: string; size?: number | string }) {
  const { c, stroke, dot, radius } = LOGO_MARK;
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
      <path d={c} stroke="#fff" strokeWidth={stroke} />
      <rect className="logo-mark__dot" x={dot.x} y={dot.y} width={dot.size} height={dot.size} rx={dot.rx} fill="#fff" />
    </svg>
  );
}

/** Écriture « creative lab ». Couleurs : --logo-ink et --logo-soft. */
export function LogoWordmark({ className }: { className?: string }) {
  const { viewBox, creative, lab } = LOGO_WORDMARK;
  const letters = (list: typeof creative | typeof lab) =>
    list.map((letter) => <path key={letter.x} d={letter.d} transform={`translate(${letter.x} 0)`} />);
  return (
    <svg
      viewBox={viewBox}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <g fill="var(--logo-ink, currentColor)">{letters(creative)}</g>
      <g fill="var(--logo-soft)">{letters(lab)}</g>
    </svg>
  );
}

/** Logo en ligne. Sa taille suit la taille de texte de `sizeClassName` (1em = hauteur de l'icône). */
export function Logo({
  className,
  sizeClassName = "text-[2.4rem]",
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
        "group inline-flex items-center gap-[0.31em] rounded-sm leading-none text-bone focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime",
        sizeClassName,
        className,
      )}
    >
      <LogoMark />
      <LogoWordmark className="h-[0.495em] w-auto" />
      <span className="sr-only">
        <span>Creative Lab</span> <span>— Accueil</span>
      </span>
    </Link>
  );
}
