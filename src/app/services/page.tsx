import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { FaqSection } from "@/components/sections/FaqSection";
import { PageCta } from "@/components/sections/PageCta";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Icon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionBackdrop } from "@/components/ui/SectionBackdrop";
import { ServiceVisual } from "@/components/visuals/ServiceVisual";
import { faqItems } from "@/data/faq";
import { services } from "@/data/services";
import { createMetadata } from "@/lib/seo";
import { buildBreadcrumbJsonLd } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const metadata: Metadata = createMetadata({
  title: "Services : création web, applications, motion & design",
  description:
    "Sites web sur mesure, applications et logiciels métiers, motion design et identité visuelle : découvrez les expertises de Creative Lab et construisons votre projet.",
  path: "/services",
  socialTitle: "Services — Création web, applications, motion & identité visuelle | Creative Lab",
});

const breadcrumbJsonLd = buildBreadcrumbJsonLd([
  { name: "Accueil", path: "/" },
  { name: "Services", path: "/services" },
]);

// Photographies générées (Flow) associées aux univers de chaque expertise.
const serviceBackdrops = [
  "/images/projects/maison-baobab-hero.webp",
  "/images/projects/terra-nova-hero.webp",
  "/images/backgrounds/cta-bg.webp",
  "/images/projects/atelier-kora-hero.webp",
];

export default function ServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c") }}
      />

      <PageHero
        eyebrow="Ce que nous faisons"
        title={
          <>
            Des idées claires.{" "}
            <span className="text-bone/45">Des outils qui font la différence.</span>
          </>
        }
        crumbs={[{ label: "Accueil", href: "/" }, { label: "Services" }]}
        description="Site vitrine, plateforme métier, film de marque ou identité complète : chaque mission commence par la même question — que voulez-vous rendre possible&nbsp;?"
        backdrop="/images/backgrounds/studio-idea.webp"
        backdropPosition="76% 32%"
      />

      <section aria-label="Accéder aux expertises" className="border-b border-bone/10 bg-ink">
        <div className="container-lab">
          <ol className="flex flex-wrap items-center gap-x-8 gap-y-3 py-5">
            {services.map((service) => (
              <li key={service.id}>
                <Link
                  href={`#${service.anchor}`}
                  className="group inline-flex items-center gap-2.5 text-sm text-bone/70 transition-colors hover:text-accent-ink"
                >
                  <span className="font-mono text-[0.625rem] tracking-[0.1em] text-accent-ink">
                    {service.number}
                  </span>
                  {service.title}
                  <Icon
                    name="arrow-down"
                    size={14}
                    className="text-sage transition-transform duration-300 group-hover:translate-y-0.5 group-hover:text-accent-ink"
                  />
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {services.map((service, index) => {
        const reversed = index % 2 === 1;
        return (
          <section
            key={service.id}
            id={service.anchor}
            className={cn(
              "relative isolate scroll-mt-20 overflow-hidden border-t border-bone/10 py-16 sm:py-20 lg:py-24",
              reversed ? "bg-ink-2" : "bg-ink",
            )}
          >
            <SectionBackdrop
              src={serviceBackdrops[index] ?? serviceBackdrops[0]}
              position={reversed ? "26% 38%" : "76% 38%"}
              dark={0.2}
              light={0.12}
            />
            <div className="container-lab relative">
              <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-8 xl:gap-12">
                <div
                  className={cn(
                    "lg:col-span-6",
                    reversed ? "lg:order-2 lg:col-start-7" : "lg:col-start-1",
                  )}
                >
                  <Reveal>
                    <div className="flex items-center gap-4">
                      <span className="font-mono text-[0.6875rem] font-medium uppercase tracking-[0.14em] text-accent-ink">
                        Service {service.number} / 04
                      </span>
                      <span className="h-px w-10 bg-lime/40" aria-hidden="true" />
                    </div>
                    <h2 className="display-lg mt-5 text-bone">{service.title}</h2>
                    <p className="serif-accent mt-4 text-[clamp(1.45rem,2.4vw,2rem)] leading-[1.16] text-accent-ink">
                      {service.promise}
                    </p>
                    <p className="mt-5 max-w-xl text-[1rem] leading-[1.78] text-bone/68">
                      {service.intro}
                    </p>
                    <p className="mt-4 max-w-xl text-[0.95rem] leading-[1.78] text-bone/68">
                      {service.description}
                    </p>
                  </Reveal>

                  <Reveal delay={0.06} className="mt-8 border-t border-bone/12 pt-6">
                    <h3 className="eyebrow text-sage">Ce que nous concevons</h3>
                    <ul className="mt-4 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
                      {service.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-[0.9rem] leading-snug text-bone/82"
                        >
                          <span
                            className="mt-[0.5em] size-1 shrink-0 rounded-full bg-lime"
                            aria-hidden="true"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </Reveal>

                  <Reveal delay={0.1} className="mt-8">
                    <div className="rounded-[1.4rem] border border-bone/10 bg-bone/[0.035] p-5 sm:p-6">
                      <h3 className="eyebrow text-sage">Ce que vous obtenez</h3>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {service.deliverables.map((item) => (
                          <span
                            key={item}
                            className="inline-flex items-center gap-1.5 rounded-full border border-bone/12 bg-ink/50 px-3 py-1.5 text-[0.8125rem] text-bone/82"
                          >
                            <Icon name="check" size={13} className="text-accent-ink" strokeWidth={2} />
                            {item}
                          </span>
                        ))}
                      </div>
                      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center">
                        <ButtonLink
                          href={`/contact?type=${service.contactType}`}
                          variant="lime"
                          size="md"
                          className="w-full sm:w-auto"
                        >
                          {service.ctaLabel}
                        </ButtonLink>
                        <p className="text-[0.8125rem] leading-relaxed text-sage">
                          Périmètre et budget ajustés à votre projet.
                        </p>
                      </div>
                    </div>
                  </Reveal>
                </div>

                <div
                  className={cn(
                    "lg:col-span-5",
                    reversed ? "lg:order-1 lg:col-start-1" : "lg:col-start-8",
                  )}
                >
                  <Reveal delay={0.08} y={24} className="lg:sticky lg:top-28">
                    <ServiceVisual visual={service.visual} />
                    <p className="mt-4 text-[0.8125rem] leading-relaxed text-sage">
                      Aperçu de démonstration — {service.promise}
                    </p>
                  </Reveal>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      <section className="border-t border-bone/10 bg-ink-2 py-14 lg:py-20">
        <div className="container-lab">
          <Reveal>
            <div className="relative isolate overflow-hidden rounded-[2rem] border border-bone/10 bg-ink p-6 sm:p-10 lg:p-14">
              <div
                className="pointer-events-none absolute inset-0 -z-10 grid-backdrop opacity-60 [mask-image:radial-gradient(80%_80%_at_70%_30%,black,transparent)]"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -right-24 -top-32 -z-10 h-[26rem] w-[26rem] rounded-full bg-lime/[0.12] blur-[100px]"
                aria-hidden="true"
              />
              <div className="grid items-center gap-8 lg:grid-cols-12">
                <div className="lg:col-span-8">
                  <p className="eyebrow text-accent-ink">
                    <span className="eyebrow-line" />
                    Un besoin à cheval sur plusieurs expertises&nbsp;?
                  </p>
                  <h2 className="display-md mt-4 max-w-2xl text-bone">
                    Les meilleurs projets sont rarement{" "}
                    <span className="serif-accent text-accent-ink">mono-disciplinaires.</span>
                  </h2>
                  <p className="mt-4 max-w-2xl text-[0.98rem] leading-relaxed text-bone/65">
                    Un site e-commerce qui mérite une vraie direction artistique, une application
                    qui a besoin d&apos;une vidéo de lancement, une identité qui doit vivre
                    immédiatement en ligne : nous relions les disciplines au lieu de vous demander
                    de gérer les interlocuteurs.
                  </p>
                </div>
                <div className="lg:col-span-4 lg:flex lg:justify-end">
                  <ButtonLink
                    href="/contact?type=plusieurs"
                    variant="lime"
                    size="lg"
                    className="w-full sm:w-auto"
                  >
                    Raconter mon projet hybride
                  </ButtonLink>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <FaqSection
        id="faq-services"
        eyebrow="Questions fréquentes"
        title={
          <>
            Vous vous demandez{" "}
            <span className="text-bone/45">si c&apos;est pour vous&nbsp;?</span>
          </>
        }
        description="Budget, délais, suivi, propriété du projet : voici les réponses aux questions que l'on nous pose le plus souvent. Pour le reste, écrivez-nous."
        items={faqItems}
        withSchema
      />

      <PageCta
        eyebrow="Passons à l'action"
        title={
          <>
            Un besoin précis&nbsp;?{" "}
            <span className="serif-accent text-accent-ink">Parlons-en simplement.</span>
          </>
        }
        description="Décrivez-nous votre activité et ce que vous aimeriez améliorer. Nous vous répondrons avec une première lecture honnête de votre besoin — et des pistes concrètes."
      />
    </>
  );
}
