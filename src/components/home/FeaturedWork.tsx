import { ProjectsShowcase } from "@/components/projects/ProjectsShowcase";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal, RevealTitle } from "@/components/ui/Reveal";
import { projects } from "@/data/projects";

export function FeaturedWork() {
  return (
    <section id="realisations" className="section-pad relative border-t border-bone/10 bg-ink">
      <div className="container-lab relative">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-8">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow text-accent-ink">
              Réalisations
            </p>
            <RevealTitle className="display-xl mt-6 text-bone">
              Des projets réels.{" "}
              <span className="serif-accent text-accent-ink">
                Des concepts pour aller plus loin.
              </span>
            </RevealTitle>
          </Reveal>
        </div>

        <ProjectsShowcase projects={projects} className="mt-14" />

        <Reveal className="mt-16 flex flex-col items-start gap-5 sm:mt-20 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-md text-[0.95rem] leading-relaxed text-sage">
            Chaque fiche projet détaille le contexte, l&apos;objectif et la solution imaginée.
          </p>
          <ButtonLink href="/realisations" variant="outline" size="lg" icon="arrow-right">
            Voir les 9 réalisations en détail
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
