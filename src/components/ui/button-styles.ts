import { cn } from "@/lib/utils";

export type ButtonVariant = "lime" | "outline" | "light" | "dark" | "ghost" | "navy";
export type ButtonSize = "sm" | "md" | "lg";

/**
 * Variantes de boutons.
 * - lime : bouton d'accent (bleu) avec texte blanc, quel que soit le thème.
 * - navy : bouton encre profonde, pour les surfaces claires (cartes papier).
 * - outline : contour, fond accent au survol.
 * - light / dark : boutons inversés (selon le fond).
 */
export function buttonStyles(
  variant: ButtonVariant = "lime",
  size: ButtonSize = "md",
  className?: string,
) {
  return cn(
    "btn group inline-flex select-none items-center justify-center gap-3 whitespace-nowrap rounded-full font-medium tracking-[-0.01em] transition-[background-color,color,border-color,transform] duration-300 ease-out focus-visible:outline-2 focus-visible:outline-offset-4 disabled:cursor-not-allowed disabled:opacity-60",
    size === "sm" && "h-10 pl-4 pr-1.5 text-[0.8125rem]",
    size === "md" && "h-12 pl-5 pr-2 text-[0.875rem] sm:h-[3.25rem] sm:pl-6 sm:pr-2.5 sm:text-[0.9375rem]",
    size === "lg" && "h-14 pl-6 pr-2 text-[0.9375rem] sm:h-16 sm:pl-8 sm:pr-2.5 sm:text-base",
    variant === "lime" &&
      "bg-lime text-on-accent hover:bg-accent-hover active:scale-[0.98]",
    variant === "navy" &&
      "bg-navy text-paper hover:bg-lime hover:text-on-accent active:scale-[0.98]",
    variant === "outline" &&
      "border border-bone/20 bg-transparent text-bone hover:border-lime hover:bg-lime hover:text-on-accent active:scale-[0.98]",
    variant === "light" &&
      "bg-bone text-ink hover:bg-lime hover:text-on-accent active:scale-[0.98]",
    variant === "dark" &&
      "bg-ink text-bone hover:bg-lime hover:text-on-accent active:scale-[0.98]",
    variant === "ghost" && "text-bone hover:text-accent-ink",
    className,
  );
}

export function buttonIconStyles(variant: ButtonVariant = "lime", size: ButtonSize = "md") {
  return cn(
    "btn-icon relative grid shrink-0 place-items-center overflow-hidden rounded-full transition-colors duration-300",
    size === "sm" && "size-7",
    size === "md" && "size-8 sm:size-9",
    size === "lg" && "size-10 sm:size-12",
    variant === "lime" && "bg-on-accent text-lime group-hover:text-accent-hover",
    variant === "navy" &&
      "bg-lime text-on-accent group-hover:bg-on-accent group-hover:text-lime",
    variant === "outline" &&
      "bg-bone/10 text-bone group-hover:bg-on-accent group-hover:text-lime",
    variant === "light" && "bg-ink text-accent-ink",
    variant === "dark" &&
      "bg-lime text-on-accent group-hover:bg-on-accent group-hover:text-lime",
    variant === "ghost" &&
      "bg-bone/10 text-bone group-hover:bg-lime group-hover:text-on-accent",
  );
}
