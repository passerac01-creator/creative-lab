import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Politique de confidentialité",
  description:
    "Comment Creative Lab collecte, utilise et protège vos données personnelles lorsque vous utilisez ce site ou son formulaire de contact.",
  path: "/confidentialite",
  noIndex: true,
});

const sections: { title: string; paragraphs: string[]; bullets?: string[] }[] = [
  {
    title: "Responsable du traitement",
    paragraphs: [
      "Les données personnelles collectées via ce site sont traitées par Creative Lab, en qualité de responsable du traitement, pour les finalités décrites ci-dessous.",
      "Nous attachons une attention particulière à la confidentialité de vos informations : seules les données nécessaires pour comprendre votre demande et vous répondre sont collectées.",
    ],
  },
  {
    title: "Données collectées",
    paragraphs: [
      "Lorsque vous utilisez le formulaire de contact, nous collectons les informations que vous choisissez de nous transmettre :",
    ],
    bullets: [
      "Votre nom et votre adresse e-mail ;",
      "Le nom de votre entreprise ou organisation, si vous le renseignez ;",
      "Le type de projet et la fourchette de budget indicatif sélectionnés ;",
      "Le contenu de votre message ;",
      "La date de votre demande et votre consentement.",
    ],
  },
  {
    title: "Données techniques",
    paragraphs: [
      "Lors de votre navigation, des données techniques de connexion (adresse IP, jour et heure de la requête, type de navigateur) peuvent être traitées par notre hébergeur pour assurer la sécurité et le bon fonctionnement du site. Notre formulaire utilise temporairement votre adresse IP pour limiter les envois abusifs ; elle n'est pas enregistrée dans notre base de demandes.",
    ],
  },
  {
    title: "Finalités et bases légales",
    paragraphs: [
      "Vos données sont utilisées uniquement pour répondre à votre demande, préparer un éventuel échange ou une proposition commerciale, et assurer la sécurité du site.",
      "Le traitement repose sur votre consentement, exprimé en cochant la case dédiée avant l'envoi du formulaire, et sur notre intérêt légitime à assurer la sécurité et le bon fonctionnement de nos services.",
    ],
  },
  {
    title: "Destinataires et prestataires",
    paragraphs: [
      "Vos informations sont destinées aux membres de Creative Lab chargés de répondre à votre demande. Elles peuvent être traitées par nos prestataires techniques (hébergement, envoi d'e-mails ou de notifications) dans la limite de ce qui est nécessaire à leur mission.",
      "Nous ne vendons, ne louons et ne partageons vos données avec aucun tiers à des fins publicitaires.",
    ],
  },
  {
    title: "Durée de conservation",
    paragraphs: [
      "Vos données sont conservées pendant la durée nécessaire au traitement de votre demande et, le cas échéant, à la relation qui en découle. Elles sont ensuite supprimées ou archivées conformément aux obligations légales applicables.",
    ],
  },
  {
    title: "Vos droits",
    paragraphs: [
      "Vous disposez d'un droit d'accès, de rectification, d'effacement, de limitation, d'opposition et de portabilité de vos données. Vous pouvez également retirer votre consentement à tout moment.",
      "Pour exercer ces droits, écrivez-nous via notre formulaire de contact en précisant l'objet de votre demande. Vous pouvez également introduire une réclamation auprès de l'autorité de protection des données compétente.",
    ],
  },
  {
    title: "Cookies et traceurs",
    paragraphs: [
      "Ce site n'utilise aucun cookie publicitaire ni aucun traceur tiers à des fins de suivi ou de profilage. Seuls des mécanismes strictement nécessaires au fonctionnement ou à la sécurité de l'hébergement peuvent être employés.",
    ],
  },
  {
    title: "Sécurité",
    paragraphs: [
      "Nous mettons en œuvre des mesures techniques et organisationnelles raisonnables pour protéger vos données contre l'accès non autorisé, la perte, l'altération ou la divulgation. Aucune transmission sur Internet ne pouvant être garantie à 100 %, nous vous invitons à ne pas nous communiquer d'informations sensibles via le formulaire.",
    ],
  },
  {
    title: "Mise à jour de cette politique",
    paragraphs: [
      "Cette politique peut être mise à jour pour refléter l'évolution de nos pratiques ou des obligations légales. La date de dernière mise à jour figure en bas de cette page.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Vos données, votre confiance"
        title="Politique de confidentialité"
        crumbs={[{ label: "Accueil", href: "/" }, { label: "Confidentialité" }]}
        description="Nous collectons le strict nécessaire pour répondre à votre demande — et rien de plus. Voici, en toute transparence, comment vos données sont traitées."
      />

      <section className="section-pad bg-ink">
        <div className="container-lab">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-10">
            <aside className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <p className="eyebrow text-sage">À consulter aussi</p>
                <div className="mt-4 flex flex-col gap-2">
                  <Link
                    href="/mentions-legales"
                    className="link-arrow inline-flex items-center justify-between gap-3 rounded-xl border border-bone/10 bg-bone/[0.03] px-4 py-3 text-sm text-bone/80 transition-colors hover:border-lime/30 hover:text-accent-ink"
                  >
                    Mentions légales
                    <span aria-hidden="true">→</span>
                  </Link>
                  <Link
                    href="/contact"
                    className="link-arrow inline-flex items-center justify-between gap-3 rounded-xl border border-bone/10 bg-bone/[0.03] px-4 py-3 text-sm text-bone/80 transition-colors hover:border-lime/30 hover:text-accent-ink"
                  >
                    Nous contacter
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
                <div className="mt-6 rounded-[1.3rem] border border-lime/20 bg-lime/[0.05] p-5">
                  <p className="text-[0.875rem] font-medium text-bone">En résumé</p>
                  <ul className="mt-3 space-y-2.5 text-[0.8125rem] leading-relaxed text-bone/65">
                    <li className="flex items-start gap-2">
                      <span className="mt-[0.5em] size-1 shrink-0 rounded-full bg-lime" aria-hidden="true" />
                      Pas de revente de données.
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-[0.5em] size-1 shrink-0 rounded-full bg-lime" aria-hidden="true" />
                      Pas de cookies publicitaires.
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-[0.5em] size-1 shrink-0 rounded-full bg-lime" aria-hidden="true" />
                      Un usage limité à votre demande.
                    </li>
                  </ul>
                </div>
              </div>
            </aside>

            <div className="page-prose lg:col-span-7 lg:col-start-6">
              {sections.map((section) => (
                <section key={section.title}>
                  <h2>{section.title}</h2>
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                  {section.bullets && (
                    <ul>
                      {section.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
              <p className="mt-10 border-t border-bone/10 pt-5 font-mono text-[0.625rem] uppercase tracking-[0.12em] text-sage">
                Dernière mise à jour : décembre 2026
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
