import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { ProjectsExplorer } from "@/components/projects/ProjectsExplorer";
import { PageCta } from "@/components/sections/PageCta";
import { createMetadata, buildBreadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Réalisations — Projets réels & concepts de démonstration",
  description:
    "Trois réalisations réelles (BlueStone Company Ltd, Design et Koncepts, Ahoénouyé) et six concepts de démonstration Creative Lab, en captures vidéo. Faites défiler pour passer d'un site au suivant, survolez une carte pour la dérouler jusqu'au pied de page.",
  path: "/realisations",
  socialTitle: "Réalisations — Projets réels & concepts | Creative Lab",
});

const breadcrumbJsonLd = buildBreadcrumbJsonLd([
  { name: "Accueil", path: "/" },
  { name: "Réalisations", path: "/realisations" },
]);

export default function RealisationsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c") }}
      />

      <PageHero
        eyebrow="Portfolio"
        title={
          <>
            Des projets réels.{" "}
            <span className="text-bone/45">Des concepts pour aller plus loin.</span>
          </>
        }
        crumbs={[{ label: "Accueil", href: "/" }, { label: "Réalisations" }]}
        description="Trois réalisations réelles — BlueStone Company Ltd, Design et Koncepts et Ahoénouyé — et six concepts de démonstration, tous filmés du haut jusqu'au pied de page. Trois sites en ligne, six pistes pour montrer notre approche du design, du web, de la vidéo et des produits digitaux."
        backdrop="/images/projects/maison-baobab-hero.webp"
        backdropPosition="74% 30%"
      />

      <section className="section-pad bg-ink">
        <div className="container-lab">
          <ProjectsExplorer />
        </div>
      </section>

      <PageCta
        eyebrow="À vous de jouer"
        title={
          <>
            Et si votre projet devenait{" "}
            <span className="serif-accent text-accent-ink">
              notre première vraie réalisation&nbsp;?
            </span>
          </>
        }
        description="Vous cherchez un partenaire pour donner forme à une idée ambitieuse&nbsp;? Racontez-nous votre projet : nous vous dirons ce que nous pouvons construire ensemble, et comment."
        primaryLabel="Présenter mon projet"
      />
    </>
  );
}
