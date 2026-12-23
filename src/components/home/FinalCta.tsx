import { BlockCurtain } from "@/components/ui/BlockCurtain";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { CtaOrb } from "@/components/ui/CtaOrb";
import { Icon } from "@/components/ui/icons";
import { Reveal, RevealTitle } from "@/components/ui/Reveal";
import { SectionBackdrop } from "@/components/ui/SectionBackdrop";
import { getWhatsAppUrl, siteConfig } from "@/data/site";

const assurances = [
  `Réponse ${siteConfig.responseTime}`,
  "Premier échange sans engagement",
  "Proposition claire et détaillée",
];

export function FinalCta() {
  const whatsappUrl = getWhatsAppUrl(
    "Bonjour Creative Lab, j'ai un projet en tête et j'aimerais en discuter.",
  );

  return (
    <div className="tone-night relative">
      <BlockCurtain />
      <section
        id="contact-cta"
        className="relative isolate overflow-hidden bg-ink text-bone"
      >
        <SectionBackdrop
          src="/images/backgrounds/cta-bg.webp"
          position="76% 32%"
          dark={0.27}
          light={0.18}
        />
        <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
          <div className="grid-backdrop absolute inset-0 opacity-60 [mask-image:radial-gradient(80%_80%_at_50%_50%,black,transparent)]" />
          <div className="absolute right-[-10%] top-[-25%] h-[42rem] w-[42rem] rounded-full bg-lime/[0.13] blur-[130px]" />
          <div className="absolute bottom-[-45%] left-[-10%] h-[34rem] w-[34rem] rounded-full bg-lime/[0.06] blur-[120px]" />
        </div>

        <div className="container-lab section-pad relative">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-8">
              <Reveal>
                <p className="eyebrow text-accent-ink">
                  Passons à l&apos;action
                </p>
                <RevealTitle className="final-cta-title mt-6 text-bone">
                  Et si votre prochain projet devenait{" "}
                  <span className="serif-accent text-accent-ink">
                    notre prochaine réalisation&nbsp;?
                  </span>
                </RevealTitle>
                <p className="mt-7 max-w-xl text-[1.05rem] leading-relaxed text-bone/68">
                  Une idée, un doute, un projet déjà dessiné&nbsp;? Racontez-nous où vous en êtes.
                  Nous vous dirons honnêtement comment nous pouvons vous aider — et par où
                  commencer.
                </p>
              </Reveal>

              <Reveal delay={0.12}>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                  <ButtonLink href="/contact" variant="lime" size="lg" className="w-full sm:w-auto">
                    Parlons de votre projet
                  </ButtonLink>
                  {whatsappUrl ? (
                    <ButtonLink
                      href={whatsappUrl}
                      variant="outline"
                      size="lg"
                      icon="whatsapp"
                      className="w-full sm:w-auto"
                    >
                      Écrire sur WhatsApp
                    </ButtonLink>
                  ) : (
                    <ButtonLink
                      href="/services"
                      variant="outline"
                      size="lg"
                      icon="arrow-right"
                      className="w-full sm:w-auto"
                    >
                      Découvrir nos services
                    </ButtonLink>
                  )}
                </div>

                <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2.5 text-[0.8125rem] text-sage">
                  {assurances.map((item) => (
                    <li key={item} className="inline-flex items-center gap-2">
                      <span className="grid size-4 place-items-center rounded-full bg-lime/15 text-accent-ink">
                        <Icon name="check" size={11} strokeWidth={2.2} />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>

            <Reveal delay={0.18} className="hidden lg:col-span-4 lg:flex lg:justify-end">
              <CtaOrb />
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
