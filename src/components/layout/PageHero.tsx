import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "@/components/ui/icons";
import { RevealTitle } from "@/components/ui/Reveal";
import { SectionBackdrop } from "@/components/ui/SectionBackdrop";
import { cn } from "@/lib/utils";

export type Crumb = {
  label: string;
  href?: string;
};

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  crumbs?: Crumb[];
  children?: ReactNode;
  className?: string;
  titleClassName?: string;
  /** Photographie d'ambiance générée, affichée en fond très discret. */
  backdrop?: string;
  backdropPosition?: string;
};

export function Breadcrumbs({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <nav aria-label="Fil d'Ariane">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[0.625rem] uppercase tracking-[0.12em] text-sage">
        {crumbs.map((crumb, index) => {
          const isLast = index === crumbs.length - 1;
          return (
            <li key={`${crumb.label}-${index}`} className="inline-flex items-center gap-2">
              {crumb.href && !isLast ? (
                <Link href={crumb.href} className="transition-colors hover:text-accent-ink">
                  {crumb.label}
                </Link>
              ) : (
                <span className={isLast ? "text-bone/80" : undefined} aria-current={isLast ? "page" : undefined}>
                  {crumb.label}
                </span>
              )}
              {!isLast && <span className="text-bone/25" aria-hidden="true">/</span>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export function PageHero({
  eyebrow,
  title,
  description,
  crumbs,
  children,
  className,
  titleClassName,
  backdrop,
  backdropPosition = "72% 34%",
}: PageHeroProps) {
  return (
    <section
      className={cn(
        "relative isolate overflow-hidden border-b border-bone/10 bg-ink",
        className,
      )}
    >
      {backdrop ? (
        <SectionBackdrop
          src={backdrop}
          position={backdropPosition}
          dark={0.2}
          light={0.13}
        />
      ) : null}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="grid-backdrop absolute inset-0 opacity-70 [mask-image:linear-gradient(to_bottom,black,transparent_92%)]" />
        <div className="absolute right-[-14%] top-[-55%] h-[44rem] w-[44rem] rounded-full bg-lime/[0.12] blur-[130px]" />
        <div className="absolute bottom-[-60%] left-[-12%] h-[30rem] w-[30rem] rounded-full bg-lime/[0.05] blur-[110px]" />
      </div>

      <div className="container-lab pb-14 pt-32 sm:pb-16 sm:pt-36 lg:pb-20 lg:pt-44">
        {crumbs && <Breadcrumbs crumbs={crumbs} />}

        <div className={cn("grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-8", crumbs && "mt-8 lg:mt-10")}>
          <div className="lg:col-span-8">
            <p className="eyebrow text-accent-ink">
              <span className="eyebrow-line" />
              {eyebrow}
            </p>
            <RevealTitle as="h1" className={cn("page-hero-title mt-6 text-bone", titleClassName)}>
              {title}
            </RevealTitle>
          </div>

          {(description || children) && (
            <div className="lg:col-span-4 lg:pb-1">
              {description && (
                <p className="max-w-md text-[1.02rem] leading-[1.7] text-bone/68">{description}</p>
              )}
              {children && <div className="mt-5">{children}</div>}
            </div>
          )}
        </div>
      </div>

      <span
        className="pointer-events-none absolute bottom-5 right-5 hidden items-center gap-2 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-sage lg:inline-flex"
        aria-hidden="true"
      >
        <Icon name="sparkle" size={12} className="text-accent-ink" />
        Creative Lab — Studio digital
      </span>
    </section>
  );
}
