import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactForm, ContactFormSkeleton } from "@/components/contact/ContactForm";
import { PageHero } from "@/components/layout/PageHero";
import { FaqSection } from "@/components/sections/FaqSection";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Icon, type IconName } from "@/components/ui/icons";
import { SectionBackdrop } from "@/components/ui/SectionBackdrop";
import { faqItems } from "@/data/faq";
import { getMailtoUrl, getWhatsAppUrl, siteConfig } from "@/data/site";
import { buildBreadcrumbJsonLd, createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Contact — Parlons de votre projet digital",
  description:
    "Un site, une application, un film ou une identité visuelle à créer ? Décrivez votre projet à Creative Lab : réponse sous 1 à 2 jours ouvrés, premier échange sans engagement et proposition claire.",
  path: "/contact",
  socialTitle: "Contact — Parlons de votre projet | Creative Lab",
});

const breadcrumbJsonLd = buildBreadcrumbJsonLd([
  { name: "Accueil", path: "/" },
  { name: "Contact", path: "/contact" },
]);

const steps: { number: string; title: string; text: string; icon: IconName }[] = [
  {
    number: "01",
    title: "Vous décrivez votre projet",
    text: "Deux minutes suffisent. Même si tout n'est pas encore clair : c'est aussi notre rôle de vous aider à y voir plus net.",
    icon: "file",
  },
  {
    number: "02",
    title: "Nous revenons vers vous",
    text: `Sous 1 à 2 jours ouvrés, avec des questions précises et une première lecture honnête de votre besoin.`,
    icon: "chat",
  },
  {
    number: "03",
    title: "Vous recevez une proposition claire",
    text: "Périmètre, livrables, délais et budget, noir sur blanc. Vous décidez ensuite, librement.",
    icon: "check",
  },
];

const trustPoints = [
  "Aucun engagement à ce stade",
  "Pas de discours commercial à rallonge",
  "Vos informations restent confidentielles",
];

export default function ContactPage() {
  const whatsappUrl = getWhatsAppUrl(
    "Bonjour Creative Lab, je souhaite discuter de mon projet digital.",
  );
  const mailtoUrl = getMailtoUrl("Demande de projet — Creative Lab");
  const hasDirectChannels = Boolean(whatsappUrl || mailtoUrl);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c") }}
      />

      <PageHero
        eyebrow="Démarrons"
        title={
          <>
            Un projet en tête&nbsp;?{" "}
            <span className="serif-accent text-accent-ink">Parlons-en.</span>
          </>
        }
        crumbs={[{ label: "Accueil", href: "/" }, { label: "Contact" }]}
        description="Décrivez-nous votre activité, votre idée ou votre blocage. Nous vous répondons avec une première lecture claire — et sans jargon inutile."
        backdrop="/images/backgrounds/contact-bg.webp"
        backdropPosition="76% 32%"
      />

      <section className="relative isolate overflow-hidden bg-ink pb-14 pt-10 sm:pb-16 lg:pb-20 lg:pt-12">
        <SectionBackdrop
          src="/images/backgrounds/studio-idea.webp"
          position="20% 40%"
          dark={0.16}
          light={0.1}
        />
        <div className="container-lab relative">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-10 xl:gap-14">
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <p className="eyebrow text-accent-ink">
                  <span className="eyebrow-line" />
                  Ce qui se passe ensuite
                </p>
                <h2 className="display-lg mt-5 text-bone">
                  Racontez-nous où vous en êtes.{" "}
                  <span className="text-bone/45">On s&apos;occupe du reste.</span>
                </h2>
                <p className="mt-5 max-w-md text-[1rem] leading-[1.75] text-bone/65">
                  Pas besoin d&apos;un cahier des charges parfait. Quelques lignes sur votre
                  activité, votre objectif et ce qui vous bloque aujourd&apos;hui nous suffisent pour
                  commencer.
                </p>

                <ol className="mt-8 space-y-6">
                  {steps.map((step) => (
                    <li key={step.number} className="flex gap-4 sm:gap-5">
                      <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-lime/25 bg-lime/10 text-accent-ink">
                        <Icon name={step.icon} size={19} />
                      </span>
                      <div>
                        <div className="flex items-baseline gap-2.5">
                          <span className="font-mono text-[0.625rem] font-medium tracking-[0.12em] text-accent-ink">
                            {step.number}
                          </span>
                          <h3 className="text-[1.05rem] font-medium leading-snug tracking-[-0.025em] text-bone">
                            {step.title}
                          </h3>
                        </div>
                        <p className="mt-1.5 max-w-md text-[0.92rem] leading-relaxed text-bone/70">
                          {step.text}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>

                {hasDirectChannels ? (
                  <div className="mt-8 rounded-[1.5rem] border border-bone/10 bg-bone/[0.03] p-5 sm:p-6">
                    <p className="text-[1rem] font-medium tracking-[-0.02em] text-bone">
                      Vous préférez échanger de vive voix&nbsp;?
                    </p>
                    <p className="mt-1.5 text-[0.875rem] leading-relaxed text-sage">
                      Écrivez-nous directement, nous répondons {siteConfig.responseTime}.
                    </p>
                    <div className="mt-4 flex flex-wrap gap-3">
                      {whatsappUrl && (
                        <ButtonLink href={whatsappUrl} variant="lime" size="md" icon="whatsapp">
                          Écrire sur WhatsApp
                        </ButtonLink>
                      )}
                      {mailtoUrl && (
                        <ButtonLink href={mailtoUrl} variant="outline" size="md" icon="mail" iconPosition="left">
                          Envoyer un e-mail
                        </ButtonLink>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="mt-8 rounded-[1.5rem] border border-bone/10 bg-bone/[0.03] p-5 sm:p-6">
                    <p className="flex items-start gap-3 text-[0.875rem] leading-relaxed text-bone/70">
                      <Icon name="shield" size={18} className="mt-0.5 shrink-0 text-accent-ink" />
                      Le formulaire est le moyen le plus simple et le plus rapide de nous expliquer
                      votre projet. Vous recevrez une réponse personnelle, jamais un message
                      automatique.
                    </p>
                  </div>
                )}

                <ul className="mt-7 flex flex-col gap-2.5">
                  {trustPoints.map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-[0.85rem] text-bone/65">
                      <span className="grid size-4 place-items-center rounded-full bg-lime/15 text-accent-ink">
                        <Icon name="check" size={11} strokeWidth={2.2} />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-7">
              <Suspense fallback={<ContactFormSkeleton />}>
                <ContactForm />
              </Suspense>
            </div>
          </div>
        </div>
      </section>

      <FaqSection
        id="faq-contact"
        eyebrow="Questions fréquentes"
        title={
          <>
            Encore une hésitation&nbsp;?{" "}
            <span className="text-bone/45">C&apos;est normal.</span>
          </>
        }
        description="Budget, délais, déroulement, propriété de votre projet : voici les réponses aux questions les plus courantes. Si la vôtre n'y figure pas, posez-la directement dans le formulaire."
        items={faqItems.slice(0, 5)}
        showCta={false}
      />
    </>
  );
}
