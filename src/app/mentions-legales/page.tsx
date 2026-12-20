import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Mentions légales",
  description: "Mentions légales du site Creative Lab, studio de création digitale.",
  path: "/mentions-legales",
  noIndex: true,
});

const sections = [
  {
    title: "Éditeur du site",
    body: [
      "Le présent site est édité par Creative Lab, studio de création digitale spécialisé dans la création web, les applications sur mesure, le motion design et l'identité visuelle.",
      "Pour toute question relative au site ou à son contenu, vous pouvez nous écrire via le formulaire de contact disponible sur la page Contact.",
    ],
  },
  {
    title: "Directeur de la publication",
    body: [
      "Le directeur de la publication est le représentant légal de Creative Lab.",
    ],
  },
  {
    title: "Hébergement",
    body: [
      "Le site est hébergé par l'hébergeur technique retenu pour sa mise en ligne. Les coordonnées complètes de l'hébergeur peuvent être obtenues sur demande via notre formulaire de contact.",
    ],
  },
  {
    title: "Propriété intellectuelle",
    body: [
      "L'ensemble des éléments composant ce site — textes, identité visuelle, illustrations, interfaces, animations, sons, code source et maquettes — est la propriété exclusive de Creative Lab, sauf mention contraire.",
      "Toute reproduction, représentation, adaptation, modification ou exploitation, totale ou partielle, par quelque procédé que ce soit, sans autorisation écrite préalable de Creative Lab, est interdite et constitue une contrefaçon.",
      "Les projets présentés dans la rubrique Réalisations sont des concepts de démonstration fictifs imaginés par Creative Lab. Ils ne correspondent à aucune mission client réelle et ne peuvent être réutilisés sans autorisation.",
    ],
  },
  {
    title: "Liens hypertextes",
    body: [
      "Le site peut contenir des liens vers des ressources externes. Creative Lab n'exerce aucun contrôle sur ces ressources et décline toute responsabilité quant à leur contenu, leur disponibilité ou leur politique de confidentialité.",
      "La mise en place de liens vers la page d'accueil du site est autorisée à titre informatif. Toute autre forme de lien ou de citation nécessite un accord préalable.",
    ],
  },
  {
    title: "Responsabilité",
    body: [
      "Creative Lab s'efforce d'assurer l'exactitude et la mise à jour des informations diffusées sur ce site, sans toutefois pouvoir garantir l'absence totale d'erreurs ou d'omissions. Les informations présentées ont une valeur indicative et ne constituent pas une offre contractuelle.",
      "Creative Lab ne saurait être tenu responsable des dommages directs ou indirects résultant de l'utilisation de ce site ou de l'impossibilité d'y accéder.",
    ],
  },
  {
    title: "Droit applicable",
    body: [
      "Le présent site et ses mentions légales sont soumis au droit applicable au lieu d'établissement de Creative Lab. En cas de litige, nous vous invitons à nous contacter en priorité afin de rechercher une solution amiable.",
    ],
  },
];

export default function LegalNoticePage() {
  return (
    <>
      <PageHero
        eyebrow="Informations légales"
        title="Mentions légales"
        crumbs={[{ label: "Accueil", href: "/" }, { label: "Mentions légales" }]}
        description="Transparence oblige : voici les informations relatives à l'éditeur, à l'hébergement et à l'utilisation des contenus de ce site."
      />

      <section className="section-pad bg-ink">
        <div className="container-lab">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-10">
            <aside className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <p className="eyebrow text-sage">À consulter aussi</p>
                <div className="mt-4 flex flex-col gap-2">
                  <Link
                    href="/confidentialite"
                    className="link-arrow inline-flex items-center justify-between gap-3 rounded-xl border border-bone/10 bg-bone/[0.03] px-4 py-3 text-sm text-bone/80 transition-colors hover:border-lime/30 hover:text-accent-ink"
                  >
                    Politique de confidentialité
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
                <p className="mt-6 text-[0.8125rem] leading-relaxed text-sage">
                  Les informations d&apos;immatriculation et de siège social de l&apos;éditeur
                  peuvent être communiquées sur demande écrite.
                </p>
              </div>
            </aside>

            <div className="page-prose lg:col-span-7 lg:col-start-6">
              {sections.map((section) => (
                <section key={section.title}>
                  <h2>{section.title}</h2>
                  {section.body.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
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
