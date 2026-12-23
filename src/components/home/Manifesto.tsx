import { FrictionStack, type Friction } from "@/components/home/FrictionStack";
import { SignalFill } from "@/components/home/SignalFill";
import { Reveal, RevealTitle } from "@/components/ui/Reveal";
import { SectionBackdrop } from "@/components/ui/SectionBackdrop";

const frictions: Friction[] = [
  {
    number: "01",
    title: "Invisible.",
    tag: "Manque de visibilité",
    description:
      "Vous faites un excellent travail, mais peu de gens le savent. Sans vitrine claire, votre expertise reste dans l'ombre.",
    fix: "Un site qui rend votre valeur évidente.",
    visual: "hidden",
  },
  {
    number: "02",
    title: "Décalée.",
    tag: "Image vieillissante",
    description:
      "Votre image ne reflète plus votre niveau réel. Un site daté — ou absent — crée un doute avant même le premier échange.",
    fix: "Une identité à la hauteur de ce que vous êtes devenu.",
    visual: "shifted",
  },
  {
    number: "03",
    title: "Manuelle.",
    tag: "Processus coûteux en temps",
    description:
      "Devis, relances, plannings, tableurs… Ce qui devrait soutenir votre croissance vous fait perdre du temps et de l'énergie.",
    fix: "Des outils qui automatisent et clarifient.",
    visual: "manual",
  },
  {
    number: "04",
    title: "Silencieuse.",
    tag: "Communication peu impactante",
    description:
      "Votre communication informe, mais n'émotionne pas. Résultat : votre message passe, votre marque reste.",
    fix: "Des contenus qui arrêtent l'attention et restent.",
    visual: "silent",
  },
];

export function Manifesto() {
  return (
    <section id="constat" className="section-pad relative isolate overflow-clip border-t border-bone/10 bg-ink">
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
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-8">
            <p className="eyebrow text-accent-ink">Le constat</p>
            <RevealTitle className="display-xl mt-6 text-bone">
                  Votre entreprise a du potentiel.{" "}
                  <span className="text-bone/45">
                    Votre présence digitale ne le montre pas encore.
                  </span>
                </RevealTitle>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-4 lg:pb-1">
            <p className="max-w-md text-[1.02rem] leading-relaxed text-bone/65">
                  Ce n'est pas une question de talent ni d'ambition. Souvent, il manque simplement
                  les bons outils pour rendre votre valeur visible, crédible et facile à choisir.
                </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-8 lg:mt-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Reveal className="lg:sticky lg:top-28">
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
                      <SignalFill width="100%" />
                    </div>
                  </div>
                  <div className="signal-row">
                    <div className="signal-label">
                      <span>Ce que le visiteur perçoit</span>
                      <span className="text-bone/65">Partielle</span>
                    </div>
                    <div className="signal-bar" aria-hidden="true">
                      <SignalFill width="31%" muted />
                    </div>
                  </div>
                  <p className="signal-foot">
                    Le fossé n'est pas une fatalité.{" "}
                    <span className="text-bone">C'est notre terrain de jeu.</span>
                  </p>
                </div>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <FrictionStack items={frictions} />
          </div>
        </div>

        <Reveal delay={0.1} className="mt-12 lg:mt-16">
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
    </section>
  );
}
