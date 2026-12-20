import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { PageCta } from "@/components/sections/PageCta";
import { Icon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { ServiceVisual } from "@/components/visuals/ServiceVisual";
import { services } from "@/data/services";
import { siteConfig } from "@/data/site";
import { commitments, convictions } from "@/data/process";
import { buildBreadcrumbJsonLd, createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "À propos — Un studio de création digitale, humain et exigeant",
  description:
    "Creative Lab réunit design, technologies et image pour transformer les idées en expériences digitales utiles. Découvrez notre approche, nos convictions et notre façon de travailler.",
  path: "/a-propos",
  socialTitle: "À propos — Creative Lab, studio de création digitale",
});

const breadcrumbJsonLd = buildBreadcrumbJsonLd([
  { name: "Accueil", path: "/" },
  { name: "À propos", path: "/a-propos" },
]);

const expectations = [
  "Des réponses claires, même quand elles ne font pas plaisir.",
  "Un budget et des délais annoncés honnêtement.",
  "Des étapes que vous validez avant que l'on continue.",
  "La propriété et la maîtrise de votre projet à la livraison.",
];

const neverHere = [
  "Des promesses de résultats intenables.",
  "Des sites copiés-collés ou des thèmes recyclés.",
  "Du jargon pour impressionner.",
  "Des projets livrés sans explication ni documentation.",
];

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c") }}
      />

      <PageHero
        eyebrow="Le studio"
        title={
          <>
            Nous croyons aux idées{" "}
            <span className="serif-accent text-accent-ink">qui prennent vie.</span>
          </>
        }
        crumbs={[{ label: "Accueil", href: "/" }, { label: "À propos" }]}
        description="Creative Lab est un studio de création digitale qui réunit design, technologie et image au service d'une seule chose : votre ambition."
        backdrop="/images/backgrounds/studio-idea.webp"
        backdropPosition="74% 34%"
      />

      <section className="section-pad relative overflow-hidden bg-ink">
        <div className="container-lab">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <Reveal>
                  <p className="eyebrow text-accent-ink">
                    <span className="eyebrow-line" />
                    Le studio
                  </p>
                  <h2 className="display-xl mt-6 text-bone">
                    Un studio né d&apos;un constat{" "}
                    <span className="text-bone/45">simple.</span>
                  </h2>
                  <p className="mt-6 max-w-md text-[1.02rem] leading-relaxed text-bone/65">
                    Nous ne croyons pas à la technologie pour la technologie, ni au design qui ne
                    sert que lui-même. Nous croyons à ce qui rend une entreprise plus claire, plus
                    crédible et plus facile à choisir.
                  </p>
                </Reveal>
              </div>
            </div>

            <div className="lg:col-span-6 lg:col-start-7">
              <Reveal>
                <p className="text-[clamp(1.35rem,2.2vw,1.7rem)] font-medium leading-[1.4] tracking-[-0.025em] text-bone">
                  Trop de belles entreprises restent invisibles ou mal outillées. Non par manque de
                  valeur, mais parce que leurs outils digitaux n&apos;ont pas été pensés à la
                  hauteur de leur potentiel.
                </p>
                <p className="mt-6 text-[1rem] leading-[1.82] text-bone/65">
                  Creative Lab est né pour combler cet écart. Nous rassemblons sous un même toit les
                  disciplines qui, trop souvent, travaillent en silos : la stratégie, le design, le
                  développement et l&apos;image. Notre travail consiste à les faire dialoguer autour
                  d&apos;un objectif business précis.
                </p>
                <p className="mt-5 text-[1rem] leading-[1.82] text-bone/65">
                  Notre rôle n&apos;est pas de vous vendre « plus de digital ». Il est de vous aider
                  à choisir ce qui compte vraiment, à écarter le superflu et à construire des
                  expériences qui vous ressemblent — et qui travaillent pour vous.
                </p>
              </Reveal>

              <Reveal delay={0.1} className="mt-10">
                <figure className="relative overflow-hidden rounded-[1.75rem] border border-bone/10 bg-bone/[0.03] p-7 sm:p-9">
                  <span
                    className="pointer-events-none absolute -right-4 -top-10 select-none font-serif text-[12rem] leading-none text-accent-ink/[0.1]"
                    aria-hidden="true"
                  >
                    »
                  </span>
                  <blockquote className="relative">
                    <p className="serif-accent text-[clamp(1.65rem,2.7vw,2.35rem)] leading-[1.16] text-bone">
                      {siteConfig.promise}
                    </p>
                  </blockquote>
                  <figcaption className="relative mt-5 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-sage">
                    Notre promesse, rien de plus — et rien de moins
                  </figcaption>
                </figure>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad border-t border-bone/10 bg-ink-2">
        <div className="container-lab">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <Reveal className="lg:col-span-7">
              <p className="eyebrow text-accent-ink">
                <span className="eyebrow-line" />
                Nos disciplines
              </p>
              <h2 className="display-xl mt-6 text-bone">
                Quatre disciplines.{" "}
                <span className="serif-accent text-accent-ink">Un seul studio.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9 lg:pb-1">
              <p className="max-w-md text-[1.02rem] leading-relaxed text-bone/65">
                Selon votre besoin, nous intervenons sur une expertise précise ou sur l&apos;ensemble
                du parcours. Dans tous les cas, vous gardez un interlocuteur unique.
              </p>
              <Link
                href="/services"
                className="link-arrow mt-5 inline-flex items-center gap-2 text-sm font-medium text-accent-ink transition-colors hover:text-bone"
              >
                Découvrir tous les services
                <Icon name="arrow-up-right" size={16} />
              </Link>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-x-6 gap-y-12 md:grid-cols-2 lg:mt-16">
            {services.map((service, index) => (
              <Reveal key={service.id} delay={index * 0.05} y={26}>
                <Link href={`/services#${service.anchor}`} className="group block rounded-[1.75rem]">
                  <ServiceVisual visual={service.visual} />
                  <div className="mt-4 flex items-start justify-between gap-5">
                    <div>
                      <span className="font-mono text-[0.625rem] tracking-[0.12em] text-accent-ink">
                        {service.number}
                      </span>
                      <h3 className="mt-1.5 text-[clamp(1.35rem,2.2vw,1.75rem)] font-medium tracking-[-0.04em] text-bone transition-colors duration-300 group-hover:text-accent-ink">
                        {service.title}
                      </h3>
                      <p className="mt-1.5 max-w-md text-[0.92rem] leading-relaxed text-bone/70">
                        {service.promise}
                      </p>
                    </div>
                    <span
                      className="mt-1 grid size-10 shrink-0 place-items-center rounded-full border border-bone/15 text-bone transition-all duration-500 group-hover:border-lime group-hover:bg-lime group-hover:text-on-accent"
                      aria-hidden="true"
                    >
                      <Icon name="arrow-up-right" size={17} />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="on-light section-pad relative overflow-hidden bg-paper text-navy">
        <div className="grid-backdrop-dark pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
        <div
          className="pointer-events-none absolute -right-24 top-8 h-[24rem] w-[24rem] rounded-full bg-lime/25 blur-[110px]"
          aria-hidden="true"
        />
        <div className="container-lab relative">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <Reveal className="lg:col-span-7">
              <p className="eyebrow text-navy/65">
                <span className="eyebrow-line" />
                Ce qui nous guide
              </p>
              <h2 className="display-xl mt-6">
                Quatre convictions.{" "}
                <span className="text-navy/55">Jamais négociables.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9 lg:pb-1">
              <p className="max-w-md text-[1.02rem] leading-relaxed text-navy/70">
                Elles ne figurent pas dans une charte rangée au fond d&apos;un tiroir : elles
                décident, à chaque projet, de ce que nous faisons — et de ce que nous refusons de
                faire.
              </p>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:mt-16 lg:gap-y-14">
            {convictions.map((item, index) => (
              <Reveal key={item.number} delay={index * 0.06}>
                <div className="flex gap-5 rounded-[1.25rem] border border-navy/10 bg-paper/70 p-5 shadow-[0_1rem_2.5rem_rgba(10,27,53,0.05)] sm:gap-7 sm:p-6">
                  <span className="font-mono text-[0.6875rem] font-medium tracking-[0.13em] text-lime">
                    {item.number}
                  </span>
                  <div>
                    <h3 className="text-[clamp(1.5rem,2.4vw,2.05rem)] font-medium leading-[1.05] tracking-[-0.04em]">
                      {item.title}
                    </h3>
                    <p className="mt-3 max-w-lg text-[0.96rem] leading-relaxed text-navy/68">
                      {item.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad relative overflow-hidden border-t border-bone/10 bg-ink">
        <div className="container-lab">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <Reveal className="lg:col-span-7">
              <p className="eyebrow text-accent-ink">
                <span className="eyebrow-line" />
                Notre façon de travailler
              </p>
              <h2 className="display-xl mt-6 text-bone">
                Clair, direct,{" "}
                <span className="serif-accent text-accent-ink">sans mauvaise surprise.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9 lg:pb-1">
              <p className="max-w-md text-[1.02rem] leading-relaxed text-bone/65">
                Un bon projet commence par une relation saine. Voici ce que nous nous engageons à
                vous offrir — et ce que vous ne trouverez jamais chez nous.
              </p>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-8 lg:mt-16 lg:grid-cols-12">
            <Reveal className="lg:col-span-6">
              <div className="grid gap-y-7">
                {commitments.map((item, index) => (
                  <div key={item.title} className="flex gap-5 border-t border-bone/12 pt-5 sm:gap-6">
                    <span className="font-mono text-[0.625rem] font-medium tracking-[0.12em] text-accent-ink">
                      0{index + 1}
                    </span>
                    <div>
                      <h3 className="text-[1.15rem] font-medium tracking-[-0.025em] text-bone">
                        {item.title}
                      </h3>
                      <p className="mt-2 max-w-lg text-[0.94rem] leading-relaxed text-bone/70">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                <div className="rounded-[1.6rem] border border-lime/25 bg-lime/[0.055] p-6">
                  <h3 className="flex items-center gap-2.5 text-[0.95rem] font-medium text-bone">
                    <span className="grid size-7 place-items-center rounded-full bg-lime text-on-accent">
                      <Icon name="check" size={15} strokeWidth={2.2} />
                    </span>
                    Ce que vous pouvez attendre
                  </h3>
                  <ul className="mt-5 space-y-3.5">
                    {expectations.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-[0.9rem] leading-snug text-bone/82">
                        <Icon name="check" size={15} className="mt-0.5 shrink-0 text-accent-ink" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-[1.6rem] border border-bone/10 bg-bone/[0.03] p-6">
                  <h3 className="flex items-center gap-2.5 text-[0.95rem] font-medium text-bone">
                    <span className="grid size-7 place-items-center rounded-full bg-bone/10 text-bone/70">
                      <Icon name="close" size={14} strokeWidth={2} />
                    </span>
                    Ce que vous ne trouverez jamais ici
                  </h3>
                  <ul className="mt-5 space-y-3.5">
                    {neverHere.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-[0.9rem] leading-snug text-bone/68">
                        <Icon name="minus" size={15} className="mt-0.5 shrink-0 text-sage" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <PageCta
        eyebrow="Faisons connaissance"
        title={
          <>
            Vous avez une ambition.{" "}
            <span className="serif-accent text-accent-ink">
              <span className="whitespace-nowrap">Donnons-lui</span> une forme à sa hauteur.
            </span>
          </>
        }
        description="Racontez-nous votre entreprise, votre idée ou votre blocage. Nous prendrons le temps de comprendre avant de proposer — et nous vous dirons franchement si nous sommes le bon partenaire."
        primaryLabel="Parlons de votre projet"
      />
    </>
  );
}
