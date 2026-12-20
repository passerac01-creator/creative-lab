"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import { Icon, type IconName } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { processSteps } from "@/data/process";

const reassurances: { icon: IconName; title: string; text: string }[] = [
  {
    icon: "chat",
    title: "Un premier échange sans pression",
    text: "Vous exposez votre besoin, nous posons les bonnes questions.",
  },
  {
    icon: "file",
    title: "Une proposition claire",
    text: "Périmètre, livrables, délais et budget, noir sur blanc.",
  },
  {
    icon: "shield",
    title: "Vous gardez la maîtrise",
    text: "Accès, sources et documentation vous sont remis à la livraison.",
  },
];

export function ProcessSection() {
  const railRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: railRef,
    offset: ["start 78%", "end 72%"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24, restDelta: 0.001 });

  return (
    <section
      id="processus"
      className="section-pad relative overflow-hidden border-t border-bone/10 bg-ink"
    >
      <div
        className="pointer-events-none absolute -left-40 bottom-0 h-[30rem] w-[30rem] rounded-full bg-lime/[0.05] blur-[120px]"
        aria-hidden="true"
      />
      <div className="container-lab relative">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow text-accent-ink">
              Notre processus
            </p>
            <h2 className="display-xl mt-6 text-bone">
              Cinq étapes.{" "}
              <span className="serif-accent text-accent-ink">Aucune zone d&apos;ombre.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5 lg:pb-1">
            <p className="max-w-md text-[1.02rem] leading-relaxed text-bone/65">
              De la première conversation à la mise en ligne, vous savez où nous allons, ce que
              vous obtenez et pourquoi chaque décision compte.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[0.625rem] uppercase tracking-[0.1em] text-sage">
              {processSteps.map((step, index) => (
                <span key={step.number} className="inline-flex items-center gap-2">
                  <span className={index === 0 ? "text-accent-ink" : undefined}>{step.title}</span>
                  {index < processSteps.length - 1 && (
                    <Icon name="arrow-right" size={11} className="text-bone/30" />
                  )}
                </span>
              ))}
            </div>
          </Reveal>
        </div>

        <div ref={railRef} className="relative mt-12 lg:mt-16">
          <div
            className="absolute left-0 right-0 top-0 hidden h-px bg-bone/12 lg:block"
            aria-hidden="true"
          >
            <motion.div
              className="process-progress-fill h-full w-full origin-left bg-lime"
              style={{ scaleX: progress }}
            />
          </div>

          <ol className="grid gap-0 lg:grid-cols-5 lg:gap-x-6">
            {processSteps.map((step) => (
              <li
                key={step.number}
                className="relative flex flex-col border-l border-bone/12 pb-9 pl-7 last:border-l-0 last:pb-0 sm:pb-10 lg:border-l-0 lg:pb-0 lg:pl-0 lg:pt-9"
              >
                <span
                  className="absolute -left-[4.5px] top-1.5 size-[9px] rounded-full bg-lime ring-4 ring-ink lg:left-0 lg:top-[-4.5px] lg:ring-0"
                  aria-hidden="true"
                />
                <span className="font-mono text-[0.625rem] font-medium uppercase tracking-[0.14em] text-accent-ink">
                  Étape {step.number}
                </span>
                <h3 className="mt-4 text-[clamp(1.55rem,2.25vw,2.05rem)] font-medium leading-none tracking-[-0.045em] text-bone">
                  {step.title}
                </h3>
                <p className="mt-3 text-[0.95rem] font-medium leading-snug text-bone/90">
                  {step.kicker}
                </p>
                <p className="mb-6 mt-2.5 text-[0.9rem] leading-relaxed text-bone/70">
                  {step.description}
                </p>
                <div className="mt-auto border-t border-bone/10 pt-4">
                  <span className="font-mono text-[0.5625rem] font-medium uppercase tracking-[0.13em] text-sage">
                    Vous repartez avec
                  </span>
                  <p className="mt-1.5 text-[0.84rem] leading-snug text-bone/80">
                    {step.deliverable}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <Reveal className="mt-14 lg:mt-20">
          <div className="grid gap-6 rounded-[1.6rem] border border-bone/10 bg-bone/[0.03] p-6 sm:grid-cols-3 sm:gap-8 sm:p-8">
            {reassurances.map((item) => (
              <div key={item.title} className="flex items-start gap-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-lime/25 bg-lime/10 text-accent-ink">
                  <Icon name={item.icon} size={18} />
                </span>
                <div>
                  <h3 className="text-[0.95rem] font-medium leading-snug text-bone">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-[0.85rem] leading-relaxed text-bone/68">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
