"use client";

import { Icon } from "@/components/ui/icons";
import { cn } from "@/lib/utils";
import { useTheme } from "./theme";

type ThemeToggleProps = {
  withLabel?: boolean;
  className?: string;
};

/**
 * Bascule thème sombre (signature Creative Lab) ⇄ thème clair (DA bleu & blanc).
 * Le choix est mémorisé dans localStorage et appliqué avant le premier rendu
 * par le script inline placé dans le <head> (aucun flash).
 */
export function ThemeToggle({ withLabel = false, className }: ThemeToggleProps) {
  const { isLight, toggleTheme } = useTheme();
  const label = isLight ? "Passer au thème sombre" : "Passer au thème clair";
  const iconName = isLight ? "moon" : "sun";

  if (withLabel) {
    return (
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={label}
        className={cn(
          "group flex h-12 w-full items-center justify-between gap-4 rounded-full border border-bone/15 bg-bone/[0.04] pl-4 pr-2 text-left text-sm font-medium text-bone transition-colors duration-300 hover:border-lime/50",
          className,
        )}
      >
        <span className="inline-flex items-center gap-2.5">
          <Icon name={iconName} size={17} className="text-accent-ink" />
          {isLight ? "Thème sombre" : "Thème clair"}
        </span>
        <span
          className="relative h-7 w-12 shrink-0 rounded-full bg-bone/12 transition-colors duration-300"
          aria-hidden="true"
        >
          <span
            className={cn(
              "absolute top-1 grid size-5 place-items-center rounded-full bg-lime text-on-accent shadow-sm transition-transform duration-300",
              isLight ? "translate-x-6" : "translate-x-1",
            )}
          >
            <span className="size-1.5 rounded-full bg-current opacity-80" />
          </span>
        </span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className={cn(
        "group relative grid size-11 shrink-0 place-items-center overflow-hidden rounded-full border border-bone/15 bg-bone/[0.04] text-bone transition-colors duration-300 hover:border-lime hover:text-accent-ink",
        className,
      )}
    >
      <Icon
        name={iconName}
        size={18}
        className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-45"
      />
    </button>
  );
}
