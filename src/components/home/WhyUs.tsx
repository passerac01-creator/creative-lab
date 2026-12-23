import Link from "next/link";
import type { CSSProperties } from "react";
import { Icon } from "@/components/ui/icons";
import {
  FoundationVisual,
  LayoutVisual,
  LinksVisual,
  SquiggleVisual,
} from "@/components/home/WhyUsVisuals";
import { InView, Reveal, RevealTitle } from "@/components/ui/Reveal";
import { SectionBackdrop } from "@/components/ui/SectionBackdrop";
import { whyUsValues } from "@/data/process";

// Même ordre que whyUsValues.
const visuals = [LayoutVisual, LinksVisual, SquiggleVisual, FoundationVisual];

/**
 * Section claire dans les deux thèmes :
 * - sombre : papier ivoire (bone) + encre ;
 * - clair : carte blanche bleutée + encre marine, dans l'esprit de la DA bleu & blanc.
 */
export function WhyUs() {
  return (
    <section
      id="pourquoi"
      className="on-light section-pad relative isolate overflow-hidden bg-paper text-navy"
    >
      <SectionBackdrop
        src="/images/backgrounds/contact-bg.webp"
        position="76% 32%"
        tone="paper"
        dark={0.11}
        light={0.07}
      />
      <div className="grid-backdrop-dark pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -right-24 top-10 h-[26rem] w-[26rem] rounded-full bg-lime/30 blur-[110px]"
        aria-hidden="true"
      />

      <div className="container-lab relative">
        <div className="mx-auto max-w-4xl text-center">
          <Reveal>
            <p className="eyebrow text-navy/60">Pourquoi Creative Lab</p>
            <RevealTitle className="display-xl mx-auto mt-6 max-w-4xl text-balance">
              Un partenaire unique.{" "}
              <span className="text-navy/55">Quatre façons de voir plus grand.</span>
            </RevealTitle>
            <p className="mx-auto mt-6 max-w-2xl text-[1.02rem] leading-relaxed text-navy/70">
              Chez Creative Lab, la stratégie, le design, la technologie et l&apos;image se
              parlent. Pas de relais perdus, pas de promesses que le code ne tient pas.
            </p>
          </Reveal>

        </div>

        <InView className="why-bento mt-12 lg:mt-14" amount={0.15}>
          {whyUsValues.map((value, index) => {
            const Visual = visuals[index];
            return (
              <article
                key={value.number}
                className="why-tile deal"
                data-spot=""
                style={{ "--i": index } as CSSProperties}
              >
                <div className="why-tile__visual">
                  <Visual />
                </div>
                <div className="why-tile__body">
                  <span className="font-mono text-[0.6875rem] font-medium tracking-[0.13em] text-lime">
                    {value.number}
                  </span>
                  <h3 className="mt-2.5 text-[clamp(1.55rem,2.3vw,2.15rem)] font-medium leading-[1.04] tracking-[-0.04em]">
                    {value.title}
                  </h3>
                  <p className="mt-3 max-w-xl text-[0.94rem] leading-relaxed text-navy/70">
                    {value.description}
                  </p>
                </div>
              </article>
            );
          })}
        </InView>

        <div className="text-center">
          <Reveal delay={0.1} className="mt-10">
            <Link
              href="/a-propos"
              className="link-arrow inline-flex items-center gap-2 text-sm font-semibold text-navy transition-colors hover:text-lime"
            >
              Découvrir notre approche du studio
              <Icon name="arrow-up-right" size={16} />
            </Link>
          </Reveal>
        </div>

        <Reveal className="mt-12 lg:mt-16">
          <div className="flex flex-col gap-5 rounded-[1.5rem] bg-navy px-6 py-5 text-paper sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-6">
            <p className="flex items-center gap-3 text-[0.95rem] sm:text-base">
              <span className="text-[#7cb0ff]" aria-hidden="true">
                ✦
              </span>
              Un seul interlocuteur, du premier échange à la mise en ligne.
            </p>
            <Link
              href="/contact"
              className="link-arrow inline-flex items-center gap-2 text-sm font-medium text-[#7cb0ff] transition-colors hover:text-paper"
            >
              Parler de mon projet
              <Icon name="arrow-up-right" size={16} />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
