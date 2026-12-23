import type { CSSProperties } from "react";
import { packs, packsNote } from "@/data/packs";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Icon } from "@/components/ui/icons";
import { InView, Reveal, RevealTitle } from "@/components/ui/Reveal";
import { SectionBackdrop } from "@/components/ui/SectionBackdrop";
import { cn } from "@/lib/utils";

/**
 * Section « Packs » : trois offres cadrées (identité + motion, site web + motion,
 * SaaS / solution digitale + motion) avec tarifs en FCFA et CTA vers le formulaire.
 */
export function PacksSection() {
  return (
    <section
      id="packs"
      className="section-pad relative isolate overflow-hidden border-t border-bone/10 bg-ink-2"
    >
      <SectionBackdrop
        src="/images/backgrounds/studio-idea.webp"
        position="76% 34%"
        dark={0.13}
        light={0.07}
      />
      <div
        className="pointer-events-none absolute -right-40 top-10 h-[30rem] w-[30rem] rounded-full bg-lime/[0.055] blur-[120px]"
        aria-hidden="true"
      />

      <div className="container-lab relative">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow text-accent-ink">
              Nos packs
            </p>
            <RevealTitle className="display-xl mt-6 text-bone">
              Trois packs clairs.{" "}
              <span className="serif-accent text-accent-ink">
                Un projet sans zone d&apos;ombre.
              </span>
            </RevealTitle>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5 lg:pb-1">
            <p className="max-w-md text-[1.02rem] leading-relaxed text-bone/65">
              De l&apos;identité à la solution digitale, choisissez votre point de départ. Chaque
              pack inclut le motion design et s&apos;ajuste après un premier échange.
            </p>
          </Reveal>
        </div>

        <InView className="pack-deal mt-11 grid items-stretch gap-5 lg:mt-14 lg:grid-cols-3" amount={0.12}>
          {packs.map((pack, index) => (
            <div
              key={pack.id}
              className="deal h-full"
              style={{ "--i": index } as CSSProperties}
            >
              <article
                className={cn(
                  "pack-card relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border p-6 sm:p-7",
                  pack.featured
                    ? "pack-card--featured border-lime/45"
                    : "border-bone/10",
                )}
                data-spot=""
                aria-labelledby={`pack-${pack.id}-title`}
              >
                {pack.featured ? (
                  <div
                    className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-lime via-[#7fb0ff] to-transparent"
                    aria-hidden="true"
                  />
                ) : null}

                <div className="flex items-start justify-between gap-4">
                  <span
                    className={cn(
                      "grid size-11 shrink-0 place-items-center rounded-[0.95rem] border",
                      pack.featured
                        ? "border-transparent bg-lime text-on-accent shadow-[0_0.8rem_1.8rem_rgba(21,94,239,0.28)]"
                        : "border-lime/25 bg-lime/10 text-accent-ink",
                    )}
                    aria-hidden="true"
                  >
                    <Icon name={pack.icon} size={20} />
                  </span>

                  <div className="flex flex-wrap items-center justify-end gap-2">
                    {pack.badge ? (
                      <span
                        className={cn(
                          "rounded-full border px-3 py-1 font-mono text-[0.5625rem] font-medium uppercase tracking-[0.1em]",
                          pack.featured
                            ? "border-lime/30 bg-lime text-on-accent"
                            : "border-bone/15 bg-ink/30 text-sage",
                        )}
                      >
                        {pack.badge}
                      </span>
                    ) : null}
                    <span className="font-mono text-[0.625rem] tracking-[0.12em] text-sage">
                      {pack.number}
                    </span>
                  </div>
                </div>

                <p className="mt-6 font-mono text-[0.625rem] font-medium uppercase tracking-[0.13em] text-accent-ink">
                  {pack.kicker}
                </p>
                <h3
                  id={`pack-${pack.id}-title`}
                  className="mt-2 text-[clamp(1.65rem,2.4vw,2.15rem)] font-medium leading-[1.02] tracking-[-0.045em] text-bone"
                >
                  {pack.name}
                </h3>
                <p className="mt-3 text-[0.92rem] leading-relaxed text-bone/68">
                  {pack.description}
                </p>

                <div className="mt-6 border-y border-bone/10 py-5">
                  <p className="font-mono text-[0.5625rem] font-medium uppercase tracking-[0.13em] text-sage">
                    {pack.pricePrefix}
                  </p>
                  <p className="mt-2 text-[clamp(1.7rem,2.7vw,2.3rem)] font-medium leading-none tracking-[-0.045em] text-bone">
                    {pack.price}
                  </p>
                </div>

                <div className="mt-6 flex flex-1 flex-col gap-5">
                  {pack.sections.map((section) => (
                    <div key={section.title}>
                      <h4 className="font-mono text-[0.625rem] font-medium uppercase tracking-[0.13em] text-sage">
                        {section.title}
                      </h4>
                      {section.kind === "tags" ? (
                        <ul className="mt-3 flex flex-wrap gap-2">
                          {section.items.map((item) => (
                            <li
                              key={item.label}
                              className="inline-flex items-center rounded-full border border-bone/12 bg-ink/35 px-3 py-1.5 text-[0.78rem] leading-none text-bone/82"
                            >
                              {item.label}
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <ul className="mt-3 space-y-2.5">
                          {section.items.map((item) => (
                            <li
                              key={item.label}
                              className="flex items-start gap-2.5 text-[0.88rem] leading-snug text-bone/80"
                            >
                              <span
                                className={cn(
                                  "mt-[0.1rem] grid size-[1.125rem] shrink-0 place-items-center rounded-full",
                                  item.highlight
                                    ? "bg-lime text-on-accent"
                                    : "bg-lime/12 text-accent-ink",
                                )}
                                aria-hidden="true"
                              >
                                <Icon
                                  name={item.highlight ? "sparkle" : "check"}
                                  size={11}
                                  strokeWidth={2.2}
                                />
                              </span>
                              <span className={item.highlight ? "font-medium text-bone" : undefined}>
                                {item.label}
                              </span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>

                <div className="mt-7">
                  <ButtonLink
                    href={pack.href}
                    variant={pack.featured ? "lime" : "outline"}
                    size="md"
                    className="w-full"
                    icon="arrow-up-right"
                    aria-label={`${pack.ctaLabel ?? "Demander ce pack"} — ${pack.name}`}
                  >
                    {pack.ctaLabel ?? "Demander ce pack"}
                  </ButtonLink>
                </div>
              </article>
            </div>
          ))}
        </InView>

        <Reveal delay={0.08} className="mt-7">
          <p className="border-t border-bone/10 pt-5 text-[0.8rem] leading-relaxed text-sage">
            {packsNote}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
