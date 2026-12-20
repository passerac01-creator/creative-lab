"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { mainNav, siteConfig } from "@/data/site";
import { projects } from "@/data/projects";
import { cn } from "@/lib/utils";
import { buttonIconStyles, buttonStyles } from "@/components/ui/button-styles";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { Icon } from "@/components/ui/icons";
import { Logo } from "@/components/ui/Logo";

function isActivePath(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [lastPathname, setLastPathname] = useState(pathname);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = useCallback(() => {
    setOpen(false);
    window.requestAnimationFrame(() => toggleRef.current?.focus({ preventScroll: true }));
  }, []);

  // Ferme le menu lors d'un changement de route (ajustement d'état pendant le rendu,
  // sans effet supplémentaire).
  if (lastPathname !== pathname) {
    setLastPathname(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      const firstLink = panelRef.current?.querySelector<HTMLElement>("a[href], button:not([disabled])");
      firstLink?.focus({ preventScroll: true });
    }, 80);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu();
        return;
      }

      if (event.key !== "Tab") return;

      const focusables: HTMLElement[] = [];
      if (toggleRef.current) focusables.push(toggleRef.current);
      panelRef.current
        ?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])")
        .forEach((element) => focusables.push(element));

      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", onKeyDown);
      document.documentElement.style.overflow = previousOverflow;
    };
  }, [open, closeMenu]);

  // Les fiches avec un héros photographique sombre gardent l'en-tête en verre
  // même en haut de page, pour rester lisible dans les deux thèmes.
  const hasPhotoHero = projects.some(
    (project) => Boolean(project.heroImage) && pathname === `/realisations/${project.slug}`,
  );
  const solidHeader = (scrolled || hasPhotoHero) && !open;

  return (
    <>
      <header
        className={cn(
          "site-header fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500",
          solidHeader
            ? cn(
                "border-b border-bone/10 backdrop-blur-xl",
                hasPhotoHero && !scrolled
                  ? "bg-ink/90"
                  : "bg-ink/80 supports-[backdrop-filter]:bg-ink/65",
              )
            : "border-b border-transparent bg-transparent",
        )}
      >
        <div
          className={cn(
            "container-lab grid grid-cols-[1fr_auto] items-center transition-[height] duration-500 lg:grid-cols-[1fr_auto_1fr]",
            scrolled ? "h-[4.25rem] lg:h-[4.5rem]" : "h-[4.5rem] lg:h-[5.5rem]",
          )}
        >
          <Logo className="justify-self-start" markSize={scrolled ? 27 : 30} />

          <nav aria-label="Navigation principale" className="hidden items-center gap-8 lg:flex xl:gap-10">
            {mainNav.map((item) => {
              const active = isActivePath(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="nav-link"
                  aria-current={active ? "page" : undefined}
                >
                  <span className="nav-link-track" aria-hidden="true">
                    <span>{item.label}</span>
                    <span className="text-accent-ink">{item.label}</span>
                  </span>
                  <span className="sr-only">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center justify-end gap-2.5 justify-self-end">
            <ThemeToggle className="hidden lg:grid" />

            <Link
              href="/contact"
              className={cn(
                buttonStyles("lime", "sm"),
                "hidden h-11 pl-5 pr-1.5 text-sm sm:inline-flex",
              )}
            >
              <span>Démarrer un projet</span>
              <span className={cn(buttonIconStyles("lime", "sm"), "size-8")} aria-hidden="true">
                <Icon name="arrow-up-right" size={16} />
              </span>
            </Link>

            <ThemeToggle className="grid lg:hidden" />

            <button
              ref={toggleRef}
              type="button"
              className="relative grid size-11 place-items-center rounded-full border border-bone/15 bg-bone/[0.04] text-bone transition-colors hover:border-lime hover:text-accent-ink lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
              onClick={() => (open ? closeMenu() : setOpen(true))}
            >
              <span className="relative block h-4 w-5" aria-hidden="true">
                <span
                  className={cn(
                    "absolute left-0 top-[3px] h-[1.5px] w-full rounded-full bg-current transition-transform duration-300",
                    open && "translate-y-[4.5px] rotate-45",
                  )}
                />
                <span
                  className={cn(
                    "absolute bottom-[3px] left-0 h-[1.5px] w-full rounded-full bg-current transition-transform duration-300",
                    open && "-translate-y-[4.5px] -rotate-45",
                  )}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Menu de navigation"
            className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-ink lg:hidden"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
              <div className="absolute -right-24 top-16 size-72 rounded-full bg-lime/15 blur-[90px]" />
              <div className="grid-backdrop absolute inset-0 opacity-50 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" />
            </div>

            <div className="container-lab relative flex min-h-full flex-col pb-8 pt-[6.25rem]">
              <nav aria-label="Navigation mobile" className="flex flex-col">
                {mainNav.map((item, index) => {
                  const active = isActivePath(pathname, item.href);
                  return (
                    <motion.div
                      key={item.href}
                      initial={reduceMotion ? false : { opacity: 0, y: 22 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.06 + index * 0.06, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                      className="border-b border-bone/10"
                    >
                      <Link
                        href={item.href}
                        className="group flex items-baseline justify-between gap-4 py-5"
                        onClick={() => setOpen(false)}
                        aria-current={active ? "page" : undefined}
                      >
                        <span
                          className={cn(
                            "text-[clamp(2.3rem,10vw,3.75rem)] font-medium leading-[0.98] tracking-[-0.055em] transition-colors",
                            active ? "text-accent-ink" : "text-bone group-hover:text-accent-ink",
                          )}
                        >
                          {item.label}
                        </span>
                        <span className="flex items-center gap-3 font-mono text-[0.6875rem] tracking-[0.12em] text-sage">
                          {String(index + 1).padStart(2, "0")}
                          <Icon
                            name="arrow-up-right"
                            size={20}
                            className="text-bone transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-accent-ink"
                          />
                        </span>
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>

              <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.34, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="mt-auto pt-10"
              >
                <p className="max-w-xs text-[0.95rem] leading-relaxed text-sage">
                  Une idée, un besoin, une envie de changer de dimension&nbsp;? Racontez-nous votre
                  projet.
                </p>
                <ThemeToggle withLabel className="mt-5 max-w-xs" />
                <Link
                  href="/contact"
                  onClick={() => setOpen(false)}
                  className={cn(buttonStyles("lime", "lg"), "mt-3 w-full sm:w-auto")}
                >
                  <span>Démarrer mon projet</span>
                  <span className={buttonIconStyles("lime", "lg")} aria-hidden="true">
                    <Icon name="arrow-up-right" size={20} />
                  </span>
                </Link>
                <p className="mt-4 font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-sage">
                  Réponse {siteConfig.responseTime}
                </p>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
