"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { useState } from "react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Icon } from "@/components/ui/icons";
import { Reveal, RevealTitle } from "@/components/ui/Reveal";
import { ServiceVisual } from "@/components/visuals/ServiceVisual";
import { services } from "@/data/services";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

export function ExpertiseShowcase() {
  const [activeId, setActiveId] = useState(services[0].id);
  const reduce = useReducedMotion();
  const active = services.find((service) => service.id === activeId) ?? services[0];

  return (
    <section
      id="expertises"
      className="section-pad relative overflow-hidden border-t border-bone/10 bg-ink-2"
    >
      <div
        className="pointer-events-none absolute -left-48 top-24 h-[32rem] w-[32rem] rounded-full bg-lime/[0.055] blur-[130px]"
        aria-hidden="true"
      />
      <div className="container-lab relative">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow text-accent-ink">
              Nos expertises
            </p>
            <RevealTitle className="display-xl mt-6 text-bone">
              Quatre disciplines.
              <br className="hidden lg:block" />{" "}
              <span className="text-bone/45">Une seule exigence&nbsp;:</span> que ça fonctionne, et
              que ça se voie.
            </RevealTitle>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5 lg:pb-1">
            <p className="max-w-md text-[1.02rem] leading-relaxed text-bone/65">
              Nous réunissons stratégie, design, développement et image sous un même toit, pour que
              chaque pièce serve votre objectif — pas seulement votre vitrine.
            </p>
            <Link
              href="/services"
              className="link-arrow mt-5 inline-flex items-center gap-2 text-sm font-medium text-accent-ink transition-colors hover:text-bone"
            >
              Voir tous les services
              <Icon name="arrow-up-right" size={16} />
            </Link>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-10 xl:gap-14">
          <div className="lg:col-span-7 xl:col-span-7">
            <div className="border-t border-bone/12">
              {services.map((service) => {
                const isOpen = service.id === activeId;
                return (
                  <div key={service.id} className="border-b border-bone/12">
                    <h3>
                      <button
                        type="button"
                        id={`expertise-trigger-${service.id}`}
                        aria-expanded={isOpen}
                        aria-controls={`expertise-panel-${service.id}`}
                        onClick={() => setActiveId(service.id)}
                        className="expertise-trigger group flex w-full items-center gap-4 py-5 text-left sm:gap-6 sm:py-7"
                      >
                        <span
                          className={cn(
                            "w-6 shrink-0 pt-0.5 font-mono text-[0.6875rem] tracking-[0.12em] transition-colors duration-300",
                            isOpen ? "text-accent-ink" : "text-sage group-hover:text-accent-ink",
                          )}
                        >
                          {service.number}
                        </span>
                        <span
                          className={cn(
                            "flex-1 text-[clamp(1.5rem,2.85vw,2.5rem)] font-medium leading-[1.02] tracking-[-0.045em] transition-[color,transform] duration-500",
                            isOpen
                              ? "translate-x-0.5 text-bone"
                              : "text-bone/60 group-hover:translate-x-0.5 group-hover:text-bone/85",
                          )}
                        >
                          {service.title}
                        </span>
                        <span
                          className={cn(
                            "grid size-9 shrink-0 place-items-center rounded-full border transition-all duration-400 sm:size-10",
                            isOpen
                              ? "rotate-180 border-lime bg-lime text-on-accent"
                              : "border-bone/15 text-bone/70 group-hover:border-lime group-hover:text-accent-ink",
                          )}
                          aria-hidden="true"
                        >
                          <Icon name={isOpen ? "minus" : "plus"} size={17} />
                        </span>
                      </button>
                    </h3>

                    <motion.div
                      id={`expertise-panel-${service.id}`}
                      role="region"
                      aria-labelledby={`expertise-trigger-${service.id}`}
                      aria-hidden={!isOpen}
                      inert={!isOpen}
                      initial={false}
                      animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                      transition={
                        reduce
                          ? { duration: 0 }
                          : { height: { duration: 0.48, ease: EASE }, opacity: { duration: 0.3 } }
                      }
                      className="overflow-hidden"
                    >
                      <div className="pb-7 pl-10 sm:pb-9 sm:pl-[3.25rem]">
                        <p className="max-w-xl text-[0.97rem] leading-relaxed text-bone/68">
                          {service.intro}
                        </p>

                        <ul className="mt-5 grid gap-x-6 gap-y-2 sm:grid-cols-2">
                          {service.items.map((item) => (
                            <li key={item} className="flex items-start gap-2.5 text-[0.875rem] text-bone/80">
                              <span
                                className="mt-[0.55em] size-1 shrink-0 rounded-full bg-lime"
                                aria-hidden="true"
                              />
                              {item}
                            </li>
                          ))}
                        </ul>

                        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                          <ButtonLink
                            href={`/contact?type=${service.contactType}`}
                            variant="lime"
                            size="sm"
                          >
                            {service.homeCtaLabel}
                          </ButtonLink>
                          <Link
                            href={`/services#${service.anchor}`}
                            className="link-arrow inline-flex items-center gap-1.5 text-sm font-medium text-bone/75 transition-colors hover:text-accent-ink"
                          >
                            Voir le détail du service
                            <Icon name="arrow-up-right" size={15} />
                          </Link>
                        </div>

                        <div className="mt-7 lg:hidden">
                          {isOpen && <ServiceVisual visual={service.visual} />}
                        </div>
                      </div>
                    </motion.div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="hidden lg:col-span-5 lg:block xl:col-span-5">
            <div className="sticky top-28">
              <div className="relative">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={active.id}
                    initial={{ clipPath: "inset(100% 0% 0% 0% round 28px)", y: 40 }}
                    animate={{ clipPath: "inset(0% 0% 0% 0% round 28px)", y: 0 }}
                    exit={{ clipPath: "inset(0% 0% 100% 0% round 28px)", y: -24 }}
                    transition={reduce ? { duration: 0 } : { duration: 0.45, ease: EASE }}
                  >
                    <ServiceVisual visual={active.visual} />
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="mt-6 flex items-start justify-between gap-6 border-t border-bone/10 pt-5">
                <div>
                  <p className="text-[0.95rem] font-medium leading-snug text-bone">
                    {active.promise}
                  </p>
                  <p className="mt-1.5 text-[0.85rem] leading-relaxed text-sage">
                    {active.deliverables.join(" · ")}
                  </p>
                </div>
                <span className="shrink-0 font-mono text-[0.625rem] uppercase tracking-[0.12em] text-sage">
                  {active.number} / 04
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
