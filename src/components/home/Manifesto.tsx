import { Reveal } from "@/components/ui/Reveal";
import { SectionBackdrop } from "@/components/ui/SectionBackdrop";

const frictions = [
  {
    number: "01",
    title: "Invisible.",
    tag: "Manque de visibilité",
    description:
      "Vous faites un excellent travail, mais peu de gens le savent. Sans vitrine claire, votre expertise reste dans l'ombre.",
    fix: "Un site qui rend votre valeur évidente.",
  },
  {
    number: "02",
    title: "Décalée.",
    tag: "Image vieillissante",
    description:
      "Votre image ne reflète plus votre niveau réel. Un site daté — ou absent — crée un doute avant même le premier échange.",
    fix: "Une identité à la hauteur de ce que vous êtes devenu.",
  },
  {
    number: "03",
    title: "Manuelle.",
    tag: "Processus coûteux en temps",
    description:
      "Devis, relances, plannings, tableurs… Ce qui devrait soutenir votre croissance vous fait perdre du temps et de l'énergie.",
    fix: "Des outils qui automatisent et clarifient.",
  },
  {
    number: "04",
    title: "Silencieuse.",
    tag: "Communication peu impactante",
    description:
      "Votre communication informe, mais n'émotionne pas. Résultat : votre message passe, votre marque reste.",
    fix: "Des contenus qui arrêtent l'attention et restent.",
  },
];

export function Manifesto() {
  return (
    <section id="constat" className="section-pad relative isolate overflow-hidden border-t border-bone/10 bg-ink">
      <SectionBackdrop
        src="/images/backgrounds/studio-idea.webp"
        position="72% 38%"
        dark={0.22}
        light={0.15}
      />
      <div
        className="pointer-events-none absolute -right-40 top-1/4 h-[34rem] w-[34rem] rounded-full bg-lime/[0.045] blur-[120px]"
        aria-hidden="true"
      />
      <div className="container-lab relative">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5 lg:pt-8">
            <div>
              <Reveal>
                <p className="eyebrow text-accent-ink">Le constat</p>
                <h2 className="display-xl mt-6 text-bone">
                  Votre entreprise a du potentiel.{" "}
                  <span className="text-bone/45">
                    Votre présence digitale ne le montre pas encore.
                  </span>
                </h2>
                <p className="mt-7 max-w-md text-[1.02rem] leading-relaxed text-bone/65">
                  Ce n'est pas une question de talent ni d'ambition. Souvent, il manque simplement
                  les bons outils pour rendre votre valeur visible, crédible et facile à choisir.
                </p>
              </Reveal>

              <Reveal delay={0.12} className="mt-9">
                <div className="signal-card">
                  <div className="signal-card-head">
                    <span>L'écart à combler</span>
                    <span className="font-mono text-[0.625rem] uppercase tracking-[0.12em] text-sage">
                      Illustration
                    </span>
                  </div>
                  <div className="signal-row">
                    <div className="signal-label">
                      <span>Votre valeur réelle</span>
                      <span className="text-accent-ink">Pleine</span>
                    </div>
                    <div className="signal-bar" aria-hidden="true">
                      <i style={{ width: "100%" }} />
                    </div>
                  </div>
                  <div className="signal-row">
                    <div className="signal-label">
                      <span>Ce que le visiteur perçoit</span>
                      <span className="text-bone/65">Partielle</span>
                    </div>
                    <div className="signal-bar" aria-hidden="true">
                      <i className="is-muted" style={{ width: "31%" }} />
                    </div>
                  </div>
                  <p className="signal-foot">
                    Le fossé n'est pas une fatalité.{" "}
                    <span className="text-bone">C'est notre terrain de jeu.</span>
                  </p>
                </div>
              </Reveal>
            </div>
          </div>

          <div className="lg:col-span-7 lg:pt-2">
            <div className="border-t border-bone/12">
              {frictions.map((item, index) => (
                <Reveal key={item.number} delay={index * 0.05} y={22}>
                  <div className="friction-row group relative border-b border-bone/12 py-7 sm:py-8">
                    <div className="flex gap-5 sm:gap-8">
                      <span className="friction-index pt-1.5 font-mono text-[0.6875rem] tracking-[0.12em] text-sage transition-colors duration-300 group-hover:text-accent-ink">
                        {item.number}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                          <h3 className="friction-title text-[clamp(2rem,3.7vw,3.15rem)] font-medium leading-[0.95] tracking-[-0.05em] text-bone/68 transition-[color,transform] duration-500 group-hover:translate-x-1.5 group-hover:text-bone">
                            {item.title}
                          </h3>
                          <span className="rounded-full border border-bone/12 px-3 py-1 font-mono text-[0.625rem] uppercase tracking-[0.1em] text-sage transition-colors duration-300 group-hover:border-lime/30 group-hover:text-bone/80">
                            {item.tag}
                          </span>
                        </div>
                        <p className="mt-4 max-w-xl text-[0.97rem] leading-relaxed text-bone/70">
                          {item.description}
                        </p>
                        <p className="mt-4 flex items-start gap-2.5 text-[0.875rem] font-medium text-accent-ink">
                          <span className="mt-[0.42em] h-px w-5 shrink-0 bg-lime" aria-hidden="true" />
                          {item.fix}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.1} className="mt-12">
              <figure className="relative overflow-hidden rounded-[1.75rem] border border-lime/25 bg-lime/[0.055] p-7 sm:p-10">
                <span
                  className="pointer-events-none absolute -right-10 -top-12 select-none font-serif text-[15rem] leading-none text-accent-ink/[0.09]"
                  aria-hidden="true"
                >
                  »
                </span>
                <blockquote className="relative max-w-2xl">
                  <p className="serif-accent text-[clamp(1.65rem,2.9vw,2.45rem)] leading-[1.14] tracking-[-0.02em] text-bone">
                    Une présence digitale bien pensée change la façon dont on vous perçoit —{" "}
                    <span className="text-accent-ink">et dont on vous choisit.</span>
                  </p>
                </blockquote>
                <figcaption className="relative mt-5 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-sage">
                  La conviction qui guide chaque projet
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
